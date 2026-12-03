import * as v from 'valibot'

export const ListSortDirectionSchema = v.pipe(
  v.picklist([
    'list_sort_direction_unspecified',
    'list_sort_direction_asc',
    'list_sort_direction_desc',
  ]),
  v.metadata({ ref: 'ListSortDirection' }),
)

export type ListSortDirection = v.InferOutput<typeof ListSortDirectionSchema>

export const ListSortFieldSchema = v.pipe(
  v.picklist([
    'list_sort_field_unspecified',
    'list_sort_field_created_at',
    'list_sort_field_last_modified_at',
    'list_sort_field_name',
    'list_sort_field_title',
  ]),
  v.metadata({ ref: 'ListSortField' }),
)

export type ListSortField = v.InferOutput<typeof ListSortFieldSchema>

export const ShareRelationSchema = v.pipe(
  v.pipe(
    v.picklist(['share_relation_unspecified', 'reader', 'writer']),
    v.description('Relation a subject holds on a shared registry object.'),
  ),
  v.metadata({ ref: 'ShareRelation' }),
)

export type ShareRelation = v.InferOutput<typeof ShareRelationSchema>

export const RegistrySharingScopeSchema = v.pipe(
  v.picklist(['sharing_scope_unspecified', 'private', 'workspace']),
  v.metadata({ ref: 'RegistrySharingScope' }),
)

export type RegistrySharingScope = v.InferOutput<typeof RegistrySharingScopeSchema>

export const AliasListSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ values: v.array(v.string()) })),
    v.description(
      'Presence wrapper for a set of alias labels on update RPCs. As a message field it carries presence, so callers can distinguish "leave aliases unchanged" (field omitted) from "clear all aliases" (field set, empty ``values``).',
    ),
  ),
  v.metadata({ ref: 'AliasList' }),
)

export type AliasList = v.InferOutput<typeof AliasListSchema>

export const PromptVariableSchema = v.pipe(
  v.partial(v.strictObject({ name: v.pipe(v.string(), v.description('Stable object name.')) })),
  v.metadata({ ref: 'PromptVariable' }),
)

export type PromptVariable = v.InferOutput<typeof PromptVariableSchema>

export const PromptDefinitionSchema = v.pipe(
  v.pipe(
    v.strictObject({
      content: v.pipe(v.string(), v.description('Prompt template content.')),
      variables: v.optional(
        v.pipe(v.array(PromptVariableSchema), v.description('Variables used by the prompt.')),
      ),
    }),
    v.description('Versioned prompt content.'),
  ),
  v.metadata({ ref: 'PromptDefinition' }),
)

export type PromptDefinition = v.InferOutput<typeof PromptDefinitionSchema>

export const CreatePromptRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.string(), v.description('Stable object name.')),
    definition: PromptDefinitionSchema,
    title: v.optional(v.pipe(v.nullable(v.string()), v.description('Display title.'))),
    description: v.optional(v.pipe(v.nullable(v.string()), v.description('Display description.'))),
    notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
    sharingScope: v.optional(
      v.pipe(v.nullable(RegistrySharingScopeSchema), v.description('Registry sharing scope.')),
    ),
    aliases: v.optional(
      v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
    ),
    workspaceRelation: v.optional(
      v.pipe(
        v.nullable(ShareRelationSchema),
        v.description(
          "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreatePromptRequest' }),
)

export type CreatePromptRequest = v.InferOutput<typeof CreatePromptRequestSchema>

export const CreatePromptVersionResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      deduplicated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    }),
  ),
  v.metadata({ ref: 'CreatePromptVersionResponse' }),
)

export type CreatePromptVersionResponse = v.InferOutput<typeof CreatePromptVersionResponseSchema>

export const DeletePromptResponseSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'DeletePromptResponse' }),
)

export type DeletePromptResponse = v.InferOutput<typeof DeletePromptResponseSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('RFC 3339 timestamp.'),
    v.metadata({ examples: ['1s', '1.000340012s'] }),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const PromptVersionSchema = v.pipe(
  v.partial(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      definition: PromptDefinitionSchema,
      notes: v.pipe(v.string(), v.description('Notes for this version.')),
      aliases: v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
      createdAt: v.pipe(TimestampSchema, v.description('Creation time.')),
    }),
  ),
  v.metadata({ ref: 'PromptVersion' }),
)

export type PromptVersion = v.InferOutput<typeof PromptVersionSchema>

export const ListPromptVersionsResponseSchema = v.pipe(
  v.partial(v.strictObject({ data: v.array(PromptVersionSchema) })),
  v.metadata({ ref: 'ListPromptVersionsResponse' }),
)

export type ListPromptVersionsResponse = v.InferOutput<typeof ListPromptVersionsResponseSchema>

export const PromptSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.string(),
      name: v.pipe(v.string(), v.description('Stable object name.')),
      definition: PromptDefinitionSchema,
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      notes: v.pipe(v.string(), v.description('Notes for this version.')),
      aliases: v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
      sharingScope: v.pipe(RegistrySharingScopeSchema, v.description('Registry sharing scope.')),
      createdAt: v.pipe(TimestampSchema, v.description('Creation time.')),
      updatedAt: v.pipe(TimestampSchema, v.description('Last update time.')),
      latestVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Latest version number.'),
        v.metadata({ examples: [1] }),
      ),
      title: v.pipe(v.string(), v.description('Display title.')),
      description: v.pipe(v.string(), v.description('Display description.')),
      createdBy: v.string(),
      versionCreatedAt: TimestampSchema,
    }),
  ),
  v.metadata({ ref: 'Prompt' }),
)

export type Prompt = v.InferOutput<typeof PromptSchema>

export const ListPromptsResponseSchema = v.pipe(
  v.partial(v.strictObject({ data: v.array(PromptSchema), nextPageToken: v.string() })),
  v.metadata({ ref: 'ListPromptsResponse' }),
)

export type ListPromptsResponse = v.InferOutput<typeof ListPromptsResponseSchema>

export const SkillAssetContentSchema = v.pipe(
  v.union([v.object({ rawContent: v.string() }), v.object({ textContent: v.string() })]),
  v.metadata({ ref: 'SkillAssetContent' }),
)

export type SkillAssetContent = v.InferOutput<typeof SkillAssetContentSchema>

export const SkillDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        description: v.pipe(
          v.string(),
          v.description('Model-facing trigger and usage description.'),
        ),
        body: v.pipe(v.string(), v.description('Skill body content.')),
        assets: v.pipe(
          v.record(v.string(), SkillAssetContentSchema),
          v.description('Additional files available to the skill.'),
        ),
      }),
    ),
    v.description('Versioned skill content.'),
  ),
  v.metadata({ ref: 'SkillDefinition' }),
)

export type SkillDefinition = v.InferOutput<typeof SkillDefinitionSchema>

export const CreateSkillRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.string(), v.description('Stable object name.')),
    definition: SkillDefinitionSchema,
    notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
    sharingScope: v.optional(
      v.pipe(v.nullable(RegistrySharingScopeSchema), v.description('Registry sharing scope.')),
    ),
    aliases: v.optional(
      v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
    ),
    workspaceRelation: v.optional(
      v.pipe(
        v.nullable(ShareRelationSchema),
        v.description(
          "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateSkillRequest' }),
)

export type CreateSkillRequest = v.InferOutput<typeof CreateSkillRequestSchema>

export const CreateSkillVersionResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      deduplicated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    }),
  ),
  v.metadata({ ref: 'CreateSkillVersionResponse' }),
)

export type CreateSkillVersionResponse = v.InferOutput<typeof CreateSkillVersionResponseSchema>

export const DeleteSkillResponseSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'DeleteSkillResponse' }),
)

export type DeleteSkillResponse = v.InferOutput<typeof DeleteSkillResponseSchema>

export const SkillVersionSchema = v.pipe(
  v.partial(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      definition: SkillDefinitionSchema,
      notes: v.pipe(v.string(), v.description('Notes for this version.')),
      aliases: v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
      createdAt: v.pipe(TimestampSchema, v.description('Creation time.')),
    }),
  ),
  v.metadata({ ref: 'SkillVersion' }),
)

export type SkillVersion = v.InferOutput<typeof SkillVersionSchema>

export const ListSkillVersionsResponseSchema = v.pipe(
  v.partial(v.strictObject({ data: v.array(SkillVersionSchema) })),
  v.metadata({ ref: 'ListSkillVersionsResponse' }),
)

export type ListSkillVersionsResponse = v.InferOutput<typeof ListSkillVersionsResponseSchema>

export const SkillSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.string(),
      name: v.pipe(v.string(), v.description('Stable object name.')),
      definition: SkillDefinitionSchema,
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      notes: v.pipe(v.string(), v.description('Notes for this version.')),
      aliases: v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
      sharingScope: v.pipe(RegistrySharingScopeSchema, v.description('Registry sharing scope.')),
      createdAt: v.pipe(TimestampSchema, v.description('Creation time.')),
      updatedAt: v.pipe(TimestampSchema, v.description('Last update time.')),
      latestVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Latest version number.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Skill' }),
)

export type Skill = v.InferOutput<typeof SkillSchema>

export const ListSkillsResponseSchema = v.pipe(
  v.partial(v.strictObject({ data: v.array(SkillSchema), nextPageToken: v.string() })),
  v.metadata({ ref: 'ListSkillsResponse' }),
)

export type ListSkillsResponse = v.InferOutput<typeof ListSkillsResponseSchema>

export const AudioSpeechCapabilitiesSchema = v.pipe(
  v.object({
    modes: v.optional(
      v.pipe(v.array(v.string()), v.description('Supported modes: `offline` and/or `realtime`.')),
    ),
    instruction: v.optional(v.boolean(), false),
    response_formats: v.optional(
      v.pipe(v.array(v.string()), v.description('Accepted `response_format` values.')),
    ),
  }),
  v.metadata({ ref: 'AudioSpeechCapabilities' }),
)

export type AudioSpeechCapabilities = v.InferOutput<typeof AudioSpeechCapabilitiesSchema>

export const StreamingDelayRangeSchema = v.pipe(
  v.object({ min: v.pipe(v.number(), v.integer()), max: v.pipe(v.number(), v.integer()) }),
  v.metadata({ ref: 'StreamingDelayRange' }),
)

export type StreamingDelayRange = v.InferOutput<typeof StreamingDelayRangeSchema>

export const AudioTranscriptionCapabilitiesSchema = v.pipe(
  v.object({
    modes: v.optional(
      v.pipe(v.array(v.string()), v.description('Supported modes: `offline` and/or `realtime`.')),
    ),
    diarization: v.optional(v.boolean(), false),
    context_bias: v.optional(v.boolean(), false),
    turn_detection: v.pipe(v.optional(v.boolean(), false), v.description('Realtime only.')),
    timestamp_granularities: v.optional(
      v.pipe(v.array(v.string()), v.description('Offline only: `segment` and/or `word`.')),
    ),
    languages: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('ISO 639-1 codes accepted by `language`. Empty if it cannot be set.'),
      ),
    ),
    streaming_delays_ms: v.optional(
      v.pipe(
        v.array(StreamingDelayRangeSchema),
        v.description('Realtime only: inclusive ranges of accepted target streaming delays.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AudioTranscriptionCapabilities' }),
)

export type AudioTranscriptionCapabilities = v.InferOutput<
  typeof AudioTranscriptionCapabilitiesSchema
>

export const ModelCapabilitiesSchema = v.pipe(
  v.pipe(
    v.object({
      completion_chat: v.optional(v.boolean(), false),
      function_calling: v.optional(v.boolean(), false),
      reasoning: v.optional(v.boolean(), false),
      completion_fim: v.optional(v.boolean(), false),
      fine_tuning: v.optional(v.boolean(), false),
      vision: v.optional(v.boolean(), false),
      ocr: v.optional(v.boolean(), false),
      classification: v.optional(v.boolean(), false),
      moderation: v.optional(v.boolean(), false),
      embedding: v.optional(v.boolean(), false),
      audio: v.optional(v.boolean(), false),
      audio_transcription: v.optional(v.boolean(), false),
      audio_transcription_realtime: v.optional(v.boolean(), false),
      audio_speech: v.optional(v.boolean(), false),
      unified_resources: v.optional(v.boolean(), false),
    }),
    v.description(
      "This is populated by Harmattan, but some fields have a name\nthat we don't want to expose in the API.",
    ),
  ),
  v.metadata({ ref: 'ModelCapabilities' }),
)

export type ModelCapabilities = v.InferOutput<typeof ModelCapabilitiesSchema>

export const BaseModelCardSchema = v.pipe(
  v.object({
    id: v.string(),
    object: v.optional(v.string(), 'model'),
    created: v.optional(v.pipe(v.number(), v.integer())),
    owned_by: v.optional(v.string(), 'mistralai'),
    capabilities: ModelCapabilitiesSchema,
    name: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
    max_context_length: v.optional(v.pipe(v.number(), v.integer()), 32768),
    aliases: v.optional(v.array(v.string()), []),
    deprecation: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    deprecation_replacement_model: v.optional(v.union([v.string(), v.null()])),
    default_model_temperature: v.optional(v.union([v.number(), v.null()])),
    internal: v.optional(v.boolean(), false),
    billing_model_name: v.optional(v.union([v.string(), v.null()])),
    type: v.optional(v.literal('base'), 'base'),
    audio_transcription_capabilities: v.optional(
      v.union([AudioTranscriptionCapabilitiesSchema, v.null()]),
    ),
    audio_speech_capabilities: v.optional(v.union([AudioSpeechCapabilitiesSchema, v.null()])),
  }),
  v.metadata({ ref: 'BaseModelCard' }),
)

export type BaseModelCard = v.InferOutput<typeof BaseModelCardSchema>

export const FTModelCardSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      object: v.optional(v.string(), 'model'),
      created: v.optional(v.pipe(v.number(), v.integer())),
      owned_by: v.optional(v.string(), 'mistralai'),
      capabilities: ModelCapabilitiesSchema,
      name: v.optional(v.union([v.string(), v.null()])),
      description: v.optional(v.union([v.string(), v.null()])),
      max_context_length: v.optional(v.pipe(v.number(), v.integer()), 32768),
      aliases: v.optional(v.array(v.string()), []),
      deprecation: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      deprecation_replacement_model: v.optional(v.union([v.string(), v.null()])),
      default_model_temperature: v.optional(v.union([v.number(), v.null()])),
      internal: v.optional(v.boolean(), false),
      billing_model_name: v.optional(v.union([v.string(), v.null()])),
      type: v.optional(v.literal('fine-tuned'), 'fine-tuned'),
      job: v.string(),
      root: v.string(),
      archived: v.optional(v.boolean(), false),
    }),
    v.description('Extra fields for fine-tuned models.'),
  ),
  v.metadata({ ref: 'FTModelCard' }),
)

export type FTModelCard = v.InferOutput<typeof FTModelCardSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({
    loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
    msg: v.string(),
    type: v.string(),
    input: v.optional(v.any()),
    ctx: v.optional(v.object({})),
  }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const IPAPhonemeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The IPA phone inventory usable in pronunciation hints.\n\n``StrEnum`` members' values are their (lowercase) names via ``auto()``, so each member IS\nthe IPA string it represents. Using an enum makes ``phoneme_hints`` values self-validating\nat the API boundary (pydantic rejects any phone outside this set). **Append-only**: never\nreorder or remove entries, only add new phones (e.g. for future languages) at the end.",
    ),
  ),
  v.metadata({ ref: 'IPAPhoneme' }),
)

export type IPAPhoneme = v.InferOutput<typeof IPAPhonemeSchema>

export const MetadataDictSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({})),
    v.description('Custom type for metadata with embedded validation.'),
  ),
  v.metadata({ ref: 'MetadataDict' }),
)

export type MetadataDict = v.InferOutput<typeof MetadataDictSchema>

export const ModelListSchema = v.pipe(
  v.object({
    object: v.optional(v.string(), 'list'),
    data: v.optional(
      v.array(
        v.union([
          v.intersect([BaseModelCardSchema, v.object({ type: v.literal('base') })]),
          v.intersect([FTModelCardSchema, v.object({ type: v.literal('fine-tuned') })]),
        ]),
      ),
    ),
  }),
  v.metadata({ ref: 'ModelList' }),
)

export type ModelList = v.InferOutput<typeof ModelListSchema>

export const RawAudioSchema = v.pipe(
  v.strictObject({ data: v.union([v.string(), v.string()]) }),
  v.metadata({ ref: 'RawAudio' }),
)

export type RawAudio = v.InferOutput<typeof RawAudioSchema>

export const SpeechAssistantTurnSchema = v.pipe(
  v.strictObject({
    role: v.literal('assistant'),
    text: v.pipe(v.string(), v.description('Text the assistant spoke on this turn.')),
    audio: v.pipe(
      RawAudioSchema,
      v.description(
        'Audio the assistant produced for this turn, as a base64-encoded string or raw bytes.',
      ),
    ),
  }),
  v.metadata({ ref: 'SpeechAssistantTurn' }),
)

export type SpeechAssistantTurn = v.InferOutput<typeof SpeechAssistantTurnSchema>

export const SpeechOutputFormatSchema = v.pipe(
  v.picklist(['pcm', 'wav', 'mp3', 'flac', 'opus']),
  v.metadata({ ref: 'SpeechOutputFormat' }),
)

export type SpeechOutputFormat = v.InferOutput<typeof SpeechOutputFormatSchema>

export const SpeechUserTurnSchema = v.pipe(
  v.strictObject({
    role: v.literal('user'),
    audio: v.pipe(
      RawAudioSchema,
      v.description('User audio for this turn, as a base64-encoded string or raw bytes.'),
    ),
  }),
  v.metadata({ ref: 'SpeechUserTurn' }),
)

export type SpeechUserTurn = v.InferOutput<typeof SpeechUserTurnSchema>

export const SpeechRequestSchema = v.pipe(
  v.looseObject({
    model: v.optional(v.union([v.string(), v.null()])),
    metadata: v.optional(v.union([MetadataDictSchema, v.null()])),
    stream: v.optional(v.boolean(), false),
    prompt_cache_key: v.optional(v.union([v.string(), v.null()])),
    voice_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The preset or custom voice to use for generating the speech.'),
      ),
    ),
    ref_audio: v.optional(
      v.pipe(
        v.union([v.string(), v.string(), v.null()]),
        v.description('The audio reference for generating the speech.'),
      ),
    ),
    input: v.pipe(v.string(), v.description('Text to generate a speech from')),
    expressiveness: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.minValue(1), v.maxValue(5)), v.null()]),
        v.description(
          'Speaker flow-matching classifier-free guidance scale. Must be finite and at least 1.0.',
        ),
      ),
    ),
    phoneme_hints: v.optional(
      v.pipe(
        v.union([v.record(v.string(), v.array(IPAPhonemeSchema)), v.null()]),
        v.description(
          'Optional pronunciation hints mapping a (case-sensitive) word to its ordered list of IPA phones.',
        ),
      ),
    ),
    conversation_history: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.union([
              v.intersect([SpeechUserTurnSchema, v.object({ role: v.literal('user') })]),
              v.intersect([SpeechAssistantTurnSchema, v.object({ role: v.literal('assistant') })]),
            ]),
          ),
          v.null(),
        ]),
        v.description(
          'Prior turns, oldest first, alternating and ending on a user turn: `input` is the assistant reply to it. Conditions delivery, not speaker: set `voice_id` to choose the speaker. Requires `voice_id` to be a preset voice whose `kind` is `pvc`. Cannot be combined with `ref_audio`.',
        ),
      ),
    ),
    response_format: v.pipe(
      v.optional(SpeechOutputFormatSchema, 'mp3'),
      v.description('Output audio format. Defaults to mp3.'),
    ),
  }),
  v.metadata({ ref: 'SpeechRequest' }),
)

export type SpeechRequest = v.InferOutput<typeof SpeechRequestSchema>

export const ResponsesAnnotationContainerFileCitationSchema = v.pipe(
  v.looseObject({
    container_id: v.string(),
    end_index: v.pipe(v.number(), v.integer()),
    file_id: v.string(),
    filename: v.string(),
    start_index: v.pipe(v.number(), v.integer()),
    type: v.literal('container_file_citation'),
  }),
  v.metadata({ ref: 'ResponsesAnnotationContainerFileCitation' }),
)

export type ResponsesAnnotationContainerFileCitation = v.InferOutput<
  typeof ResponsesAnnotationContainerFileCitationSchema
>

export const ResponsesAnnotationFileCitationSchema = v.pipe(
  v.looseObject({
    file_id: v.string(),
    filename: v.string(),
    index: v.pipe(v.number(), v.integer()),
    type: v.literal('file_citation'),
  }),
  v.metadata({ ref: 'ResponsesAnnotationFileCitation' }),
)

export type ResponsesAnnotationFileCitation = v.InferOutput<
  typeof ResponsesAnnotationFileCitationSchema
>

export const ResponsesAnnotationFilePathSchema = v.pipe(
  v.looseObject({
    file_id: v.string(),
    index: v.pipe(v.number(), v.integer()),
    type: v.literal('file_path'),
  }),
  v.metadata({ ref: 'ResponsesAnnotationFilePath' }),
)

export type ResponsesAnnotationFilePath = v.InferOutput<typeof ResponsesAnnotationFilePathSchema>

export const ResponsesAnnotationURLCitationSchema = v.pipe(
  v.looseObject({
    end_index: v.pipe(v.number(), v.integer()),
    start_index: v.pipe(v.number(), v.integer()),
    title: v.string(),
    type: v.literal('url_citation'),
    url: v.string(),
  }),
  v.metadata({ ref: 'ResponsesAnnotationURLCitation' }),
)

export type ResponsesAnnotationURLCitation = v.InferOutput<
  typeof ResponsesAnnotationURLCitationSchema
>

export const ResponsesCallerDirectSchema = v.pipe(
  v.looseObject({ type: v.literal('direct') }),
  v.metadata({ ref: 'ResponsesCallerDirect' }),
)

export type ResponsesCallerDirect = v.InferOutput<typeof ResponsesCallerDirectSchema>

export const ResponsesCallerProgramSchema = v.pipe(
  v.looseObject({ caller_id: v.string(), type: v.literal('program') }),
  v.metadata({ ref: 'ResponsesCallerProgram' }),
)

export type ResponsesCallerProgram = v.InferOutput<typeof ResponsesCallerProgramSchema>

export const ResponsesContentSchema = v.pipe(
  v.looseObject({ text: v.string(), type: v.literal('reasoning_text') }),
  v.metadata({ ref: 'ResponsesContent' }),
)

export type ResponsesContent = v.InferOutput<typeof ResponsesContentSchema>

export const ResponsesTextSchema = v.pipe(
  v.looseObject({ type: v.literal('text') }),
  v.metadata({ ref: 'ResponsesText' }),
)

export type ResponsesText = v.InferOutput<typeof ResponsesTextSchema>

export const ResponsesGrammarSchema = v.pipe(
  v.looseObject({
    definition: v.string(),
    syntax: v.picklist(['lark', 'regex']),
    type: v.literal('grammar'),
  }),
  v.metadata({ ref: 'ResponsesGrammar' }),
)

export type ResponsesGrammar = v.InferOutput<typeof ResponsesGrammarSchema>

export const ResponsesCustomToolSchema = v.pipe(
  v.looseObject({
    name: v.string(),
    type: v.literal('custom'),
    allowed_callers: v.optional(
      v.union([v.array(v.picklist(['direct', 'programmatic'])), v.null()]),
      null,
    ),
    async: v.optional(v.union([v.boolean(), v.null()]), null),
    defer_loading: v.optional(v.union([v.boolean(), v.null()]), null),
    description: v.optional(v.union([v.string(), v.null()]), null),
    format: v.optional(v.union([ResponsesTextSchema, ResponsesGrammarSchema, v.null()]), null),
  }),
  v.metadata({ ref: 'ResponsesCustomTool' }),
)

export type ResponsesCustomTool = v.InferOutput<typeof ResponsesCustomToolSchema>

export const ResponsesPromptCacheBreakpointSchema = v.pipe(
  v.looseObject({
    mode: v.literal('explicit'),
    ttl: v.optional(v.union([v.picklist(['30m', '12h']), v.null()])),
  }),
  v.metadata({ ref: 'ResponsesPromptCacheBreakpoint' }),
)

export type ResponsesPromptCacheBreakpoint = v.InferOutput<
  typeof ResponsesPromptCacheBreakpointSchema
>

export const ResponsesInputTextSchema = v.pipe(
  v.looseObject({
    text: v.string(),
    type: v.literal('input_text'),
    prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
  }),
  v.metadata({ ref: 'ResponsesInputText' }),
)

export type ResponsesInputText = v.InferOutput<typeof ResponsesInputTextSchema>

export const ResponsesInputImageSchema = v.pipe(
  v.looseObject({
    detail: v.picklist(['low', 'high', 'auto', 'original']),
    type: v.literal('input_image'),
    file_id: v.optional(v.union([v.string(), v.null()])),
    image_url: v.optional(v.union([v.string(), v.null()])),
    prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
  }),
  v.metadata({ ref: 'ResponsesInputImage' }),
)

export type ResponsesInputImage = v.InferOutput<typeof ResponsesInputImageSchema>

export const ResponsesInputFileSchema = v.pipe(
  v.looseObject({
    type: v.literal('input_file'),
    detail: v.optional(v.union([v.picklist(['auto', 'low', 'high']), v.null()])),
    file_data: v.optional(v.union([v.string(), v.null()])),
    file_id: v.optional(v.union([v.string(), v.null()])),
    file_url: v.optional(v.union([v.string(), v.null()])),
    filename: v.optional(v.union([v.string(), v.null()])),
    prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
  }),
  v.metadata({ ref: 'ResponsesInputFile' }),
)

export type ResponsesInputFile = v.InferOutput<typeof ResponsesInputFileSchema>

export const ResponsesEasyInputMessageSchema = v.pipe(
  v.looseObject({
    content: v.union([
      v.string(),
      v.array(
        v.union([ResponsesInputTextSchema, ResponsesInputImageSchema, ResponsesInputFileSchema]),
      ),
    ]),
    role: v.picklist(['user', 'assistant', 'system', 'developer']),
    phase: v.optional(v.union([v.picklist(['commentary', 'final_answer']), v.null()])),
    type: v.optional(v.union([v.literal('message'), v.null()])),
  }),
  v.metadata({ ref: 'ResponsesEasyInputMessage' }),
)

export type ResponsesEasyInputMessage = v.InferOutput<typeof ResponsesEasyInputMessageSchema>

export const ResponsesFunctionCallOutputCallerDirectSchema = v.pipe(
  v.looseObject({ type: v.literal('direct') }),
  v.metadata({ ref: 'ResponsesFunctionCallOutputCallerDirect' }),
)

export type ResponsesFunctionCallOutputCallerDirect = v.InferOutput<
  typeof ResponsesFunctionCallOutputCallerDirectSchema
>

export const ResponsesFunctionCallOutputCallerProgramSchema = v.pipe(
  v.looseObject({ caller_id: v.string(), type: v.literal('program') }),
  v.metadata({ ref: 'ResponsesFunctionCallOutputCallerProgram' }),
)

export type ResponsesFunctionCallOutputCallerProgram = v.InferOutput<
  typeof ResponsesFunctionCallOutputCallerProgramSchema
>

export const ResponsesFunctionToolSchema = v.pipe(
  v.looseObject({
    name: v.string(),
    parameters: v.optional(v.union([v.any(), v.null()]), null),
    strict: v.optional(v.union([v.boolean(), v.null()]), null),
    type: v.literal('function'),
    allowed_callers: v.optional(
      v.union([v.array(v.picklist(['direct', 'programmatic'])), v.null()]),
      null,
    ),
    async: v.optional(v.union([v.boolean(), v.null()]), null),
    defer_loading: v.optional(v.union([v.boolean(), v.null()]), null),
    description: v.optional(v.union([v.string(), v.null()]), null),
    output_schema: v.optional(v.union([v.any(), v.null()]), null),
  }),
  v.metadata({ ref: 'ResponsesFunctionTool' }),
)

export type ResponsesFunctionTool = v.InferOutput<typeof ResponsesFunctionToolSchema>

export const ResponsesIncompleteDetailsSchema = v.pipe(
  v.looseObject({
    reason: v.optional(
      v.union([
        v.picklist(['max_output_tokens', 'max_messages', 'content_filter', 'steered']),
        v.null(),
      ]),
      null,
    ),
  }),
  v.metadata({ ref: 'ResponsesIncompleteDetails' }),
)

export type ResponsesIncompleteDetails = v.InferOutput<typeof ResponsesIncompleteDetailsSchema>

export const CountResponseInputTokensResponseSchema = v.pipe(
  v.looseObject({
    input_tokens: v.pipe(v.number(), v.integer()),
    object: v.literal('response.input_tokens'),
  }),
  v.metadata({ ref: 'CountResponseInputTokensResponse' }),
)

export type CountResponseInputTokensResponse = v.InferOutput<
  typeof CountResponseInputTokensResponseSchema
>

export const ResponsesInputTokensDetailsSchema = v.pipe(
  v.looseObject({
    cache_write_tokens: v.pipe(v.number(), v.integer()),
    cached_tokens: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'ResponsesInputTokensDetails' }),
)

export type ResponsesInputTokensDetails = v.InferOutput<typeof ResponsesInputTokensDetailsSchema>

export const ResponsesMessageSchema = v.pipe(
  v.looseObject({
    content: v.array(
      v.union([ResponsesInputTextSchema, ResponsesInputImageSchema, ResponsesInputFileSchema]),
    ),
    role: v.picklist(['user', 'system', 'developer']),
    status: v.optional(v.union([v.picklist(['in_progress', 'completed', 'incomplete']), v.null()])),
    type: v.optional(v.union([v.literal('message'), v.null()])),
  }),
  v.metadata({ ref: 'ResponsesMessage' }),
)

export type ResponsesMessage = v.InferOutput<typeof ResponsesMessageSchema>

export const ResponsesMisalignmentSteerSchema = v.pipe(
  v.looseObject({ message: v.string() }),
  v.metadata({ ref: 'ResponsesMisalignmentSteer' }),
)

export type ResponsesMisalignmentSteer = v.InferOutput<typeof ResponsesMisalignmentSteerSchema>

export const ResponsesMisalignmentSchema = v.pipe(
  v.looseObject({
    detailed_explanation: v.optional(v.union([v.string(), v.null()]), null),
    error_type: v.optional(v.union([v.string(), v.null()]), null),
    review_target: v.optional(v.union([v.string(), v.null()]), null),
    steer: v.optional(v.union([ResponsesMisalignmentSteerSchema, v.null()]), null),
  }),
  v.metadata({ ref: 'ResponsesMisalignment' }),
)

export type ResponsesMisalignment = v.InferOutput<typeof ResponsesMisalignmentSchema>

export const ResponsesErrorSchema = v.pipe(
  v.looseObject({
    code: v.picklist([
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
    message: v.string(),
    misalignment: v.optional(v.union([ResponsesMisalignmentSchema, v.null()]), null),
    param: v.optional(v.union([v.string(), v.null()]), null),
    type: v.optional(v.union([v.string(), v.null()]), null),
    reason: v.picklist(['invalid_output_format', 'generation_failed', 'missing_finish_reason']),
  }),
  v.metadata({ ref: 'ResponsesError' }),
)

export type ResponsesError = v.InferOutput<typeof ResponsesErrorSchema>

export const ResponsesOutputTextLogprobTopLogprobSchema = v.pipe(
  v.looseObject({
    token: v.string(),
    bytes: v.array(v.pipe(v.number(), v.integer())),
    logprob: v.number(),
  }),
  v.metadata({ ref: 'ResponsesOutputTextLogprobTopLogprob' }),
)

export type ResponsesOutputTextLogprobTopLogprob = v.InferOutput<
  typeof ResponsesOutputTextLogprobTopLogprobSchema
>

export const ResponsesOutputTextLogprobSchema = v.pipe(
  v.looseObject({
    token: v.string(),
    bytes: v.array(v.pipe(v.number(), v.integer())),
    logprob: v.number(),
    top_logprobs: v.array(ResponsesOutputTextLogprobTopLogprobSchema),
  }),
  v.metadata({ ref: 'ResponsesOutputTextLogprob' }),
)

export type ResponsesOutputTextLogprob = v.InferOutput<typeof ResponsesOutputTextLogprobSchema>

export const ResponsesOutputTextSchema = v.pipe(
  v.looseObject({
    annotations: v.array(
      v.union([
        ResponsesAnnotationFileCitationSchema,
        ResponsesAnnotationURLCitationSchema,
        ResponsesAnnotationContainerFileCitationSchema,
        ResponsesAnnotationFilePathSchema,
      ]),
    ),
    text: v.string(),
    type: v.literal('output_text'),
    logprobs: v.optional(v.union([v.array(ResponsesOutputTextLogprobSchema), v.null()]), null),
  }),
  v.metadata({ ref: 'ResponsesOutputText' }),
)

export type ResponsesOutputText = v.InferOutput<typeof ResponsesOutputTextSchema>

export const ResponsesOutputRefusalSchema = v.pipe(
  v.looseObject({ refusal: v.string(), type: v.literal('refusal') }),
  v.metadata({ ref: 'ResponsesOutputRefusal' }),
)

export type ResponsesOutputRefusal = v.InferOutput<typeof ResponsesOutputRefusalSchema>

export const ResponsesOutputMessageSchema = v.pipe(
  v.looseObject({
    id: v.string(),
    content: v.array(v.union([ResponsesOutputTextSchema, ResponsesOutputRefusalSchema])),
    role: v.literal('assistant'),
    status: v.picklist(['in_progress', 'completed', 'incomplete']),
    type: v.literal('message'),
    phase: v.optional(v.union([v.picklist(['commentary', 'final_answer']), v.null()]), null),
  }),
  v.metadata({ ref: 'ResponsesOutputMessage' }),
)

export type ResponsesOutputMessage = v.InferOutput<typeof ResponsesOutputMessageSchema>

export const ResponsesFunctionToolCallSchema = v.pipe(
  v.looseObject({
    arguments: v.string(),
    call_id: v.string(),
    name: v.string(),
    type: v.literal('function_call'),
    id: v.optional(v.union([v.string(), v.null()]), null),
    async: v.optional(v.union([v.boolean(), v.null()]), null),
    caller: v.optional(
      v.union([ResponsesCallerDirectSchema, ResponsesCallerProgramSchema, v.null()]),
      null,
    ),
    namespace: v.optional(v.union([v.string(), v.null()]), null),
    status: v.optional(
      v.union([v.picklist(['in_progress', 'completed', 'incomplete']), v.null()]),
      null,
    ),
  }),
  v.metadata({ ref: 'ResponsesFunctionToolCall' }),
)

export type ResponsesFunctionToolCall = v.InferOutput<typeof ResponsesFunctionToolCallSchema>

export const ResponsesSummarySchema = v.pipe(
  v.looseObject({ text: v.string(), type: v.literal('summary_text') }),
  v.metadata({ ref: 'ResponsesSummary' }),
)

export type ResponsesSummary = v.InferOutput<typeof ResponsesSummarySchema>

export const ResponsesReasoningItemSchema = v.pipe(
  v.looseObject({
    id: v.string(),
    summary: v.array(ResponsesSummarySchema),
    type: v.literal('reasoning'),
    content: v.optional(v.union([v.array(ResponsesContentSchema), v.null()]), null),
    encrypted_content: v.optional(v.union([v.string(), v.null()]), null),
    status: v.optional(
      v.union([v.picklist(['in_progress', 'completed', 'incomplete']), v.null()]),
      null,
    ),
  }),
  v.metadata({ ref: 'ResponsesReasoningItem' }),
)

export type ResponsesReasoningItem = v.InferOutput<typeof ResponsesReasoningItemSchema>

export const ResponsesToolChoiceFunctionSchema = v.pipe(
  v.looseObject({ name: v.string(), type: v.literal('function') }),
  v.metadata({ ref: 'ResponsesToolChoiceFunction' }),
)

export type ResponsesToolChoiceFunction = v.InferOutput<typeof ResponsesToolChoiceFunctionSchema>

export const ResponsesToolFunctionSchema = v.pipe(
  v.looseObject({
    name: v.string(),
    type: v.literal('function'),
    allowed_callers: v.optional(
      v.union([v.array(v.picklist(['direct', 'programmatic'])), v.null()]),
      null,
    ),
    async: v.optional(v.union([v.boolean(), v.null()]), null),
    defer_loading: v.optional(v.union([v.boolean(), v.null()]), null),
    description: v.optional(v.union([v.string(), v.null()]), null),
    output_schema: v.optional(v.union([v.any(), v.null()]), null),
    parameters: v.optional(v.union([v.any(), v.null()]), null),
    strict: v.optional(v.union([v.boolean(), v.null()]), null),
  }),
  v.metadata({ ref: 'ResponsesToolFunction' }),
)

export type ResponsesToolFunction = v.InferOutput<typeof ResponsesToolFunctionSchema>

export const ResponsesNamespaceToolSchema = v.pipe(
  v.looseObject({
    description: v.string(),
    name: v.string(),
    tools: v.array(v.union([ResponsesToolFunctionSchema, ResponsesCustomToolSchema])),
    type: v.literal('namespace'),
  }),
  v.metadata({ ref: 'ResponsesNamespaceTool' }),
)

export type ResponsesNamespaceTool = v.InferOutput<typeof ResponsesNamespaceToolSchema>

export const ResponsesSupportedReasoningSchema = v.pipe(
  v.object({
    effort: v.optional(
      v.union([v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']), v.null()]),
      null,
    ),
  }),
  v.metadata({ ref: 'ResponsesSupportedReasoning' }),
)

export type ResponsesSupportedReasoning = v.InferOutput<typeof ResponsesSupportedReasoningSchema>

export const ResponsesFormatTextSchema = v.pipe(
  v.looseObject({ type: v.literal('text') }),
  v.metadata({ ref: 'ResponsesFormatText' }),
)

export type ResponsesFormatText = v.InferOutput<typeof ResponsesFormatTextSchema>

export const ResponsesFormatTextJSONSchemaConfigSchema = v.pipe(
  v.looseObject({
    name: v.string(),
    schema: v.any(),
    type: v.literal('json_schema'),
    description: v.optional(v.union([v.string(), v.null()]), null),
    strict: v.optional(v.union([v.boolean(), v.null()]), null),
  }),
  v.metadata({ ref: 'ResponsesFormatTextJSONSchemaConfig' }),
)

export type ResponsesFormatTextJSONSchemaConfig = v.InferOutput<
  typeof ResponsesFormatTextJSONSchemaConfigSchema
>

export const ResponsesFormatJSONObjectSchema = v.pipe(
  v.looseObject({ type: v.literal('json_object') }),
  v.metadata({ ref: 'ResponsesFormatJSONObject' }),
)

export type ResponsesFormatJSONObject = v.InferOutput<typeof ResponsesFormatJSONObjectSchema>

export const ResponsesTextConfigSchema = v.pipe(
  v.looseObject({
    format: v.optional(
      v.union([
        ResponsesFormatTextSchema,
        ResponsesFormatTextJSONSchemaConfigSchema,
        ResponsesFormatJSONObjectSchema,
        v.null(),
      ]),
      null,
    ),
    verbosity: v.optional(v.union([v.picklist(['low', 'medium', 'high']), v.null()]), null),
  }),
  v.metadata({ ref: 'ResponsesTextConfig' }),
)

export type ResponsesTextConfig = v.InferOutput<typeof ResponsesTextConfigSchema>

export const ResponsesOutputTokensDetailsSchema = v.pipe(
  v.looseObject({ reasoning_tokens: v.pipe(v.number(), v.integer()) }),
  v.metadata({ ref: 'ResponsesOutputTokensDetails' }),
)

export type ResponsesOutputTokensDetails = v.InferOutput<typeof ResponsesOutputTokensDetailsSchema>

export const ResponsesUsageSchema = v.pipe(
  v.looseObject({
    input_tokens: v.pipe(v.number(), v.integer()),
    input_tokens_details: ResponsesInputTokensDetailsSchema,
    output_tokens: v.pipe(v.number(), v.integer()),
    output_tokens_details: ResponsesOutputTokensDetailsSchema,
    total_tokens: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'ResponsesUsage' }),
)

export type ResponsesUsage = v.InferOutput<typeof ResponsesUsageSchema>

export const CreateResponseResponseSchema = v.pipe(
  v.looseObject({
    id: v.string(),
    created_at: v.number(),
    error: v.optional(v.union([ResponsesErrorSchema, v.null()]), null),
    incomplete_details: v.optional(v.union([ResponsesIncompleteDetailsSchema, v.null()]), null),
    instructions: v.optional(v.union([v.string(), v.null()]), null),
    metadata: v.optional(v.union([v.record(v.string(), v.string()), v.null()]), null),
    model: v.string(),
    object: v.literal('response'),
    output: v.array(
      v.union([
        ResponsesOutputMessageSchema,
        ResponsesFunctionToolCallSchema,
        ResponsesReasoningItemSchema,
      ]),
    ),
    parallel_tool_calls: v.boolean(),
    temperature: v.optional(v.union([v.number(), v.null()]), null),
    tool_choice: v.union([
      v.picklist(['none', 'auto', 'required']),
      ResponsesToolChoiceFunctionSchema,
    ]),
    tools: v.array(v.union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema])),
    top_p: v.optional(v.union([v.number(), v.null()]), null),
    background: v.optional(v.union([v.boolean(), v.null()]), null),
    completed_at: v.optional(v.union([v.number(), v.null()]), null),
    max_output_tokens: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), null),
    max_tool_calls: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), null),
    previous_response_id: v.optional(v.union([v.string(), v.null()]), null),
    prompt_cache_key: v.optional(v.union([v.string(), v.null()]), null),
    prompt_cache_retention: v.optional(v.union([v.picklist(['in_memory', '24h']), v.null()]), null),
    reasoning: v.optional(v.union([ResponsesSupportedReasoningSchema, v.null()]), null),
    safety_identifier: v.optional(v.union([v.string(), v.null()]), null),
    service_tier: v.optional(
      v.union([
        v.picklist(['auto', 'default', 'flex', 'scale', 'priority', 'fast', 'ultrafast']),
        v.null(),
      ]),
      null,
    ),
    status: v.optional(
      v.union([
        v.picklist(['completed', 'failed', 'in_progress', 'cancelled', 'queued', 'incomplete']),
        v.null(),
      ]),
      null,
    ),
    text: v.optional(v.union([ResponsesTextConfigSchema, v.null()]), null),
    top_logprobs: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), null),
    truncation: v.optional(v.union([v.picklist(['auto', 'disabled']), v.null()]), null),
    usage: v.optional(v.union([ResponsesUsageSchema, v.null()]), null),
    user: v.optional(v.union([v.string(), v.null()]), null),
  }),
  v.metadata({ ref: 'CreateResponseResponse' }),
)

export type CreateResponseResponse = v.InferOutput<typeof CreateResponseResponseSchema>

export const ResponsesPartReasoningTextSchema = v.pipe(
  v.looseObject({ text: v.string(), type: v.literal('reasoning_text') }),
  v.metadata({ ref: 'ResponsesPartReasoningText' }),
)

export type ResponsesPartReasoningText = v.InferOutput<typeof ResponsesPartReasoningTextSchema>

export const ResponsesContentPartAddedEventSchema = v.pipe(
  v.looseObject({
    content_index: v.pipe(v.number(), v.integer()),
    item_id: v.string(),
    output_index: v.pipe(v.number(), v.integer()),
    part: v.union([
      ResponsesOutputTextSchema,
      ResponsesOutputRefusalSchema,
      ResponsesPartReasoningTextSchema,
    ]),
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.content_part.added'),
  }),
  v.metadata({ ref: 'ResponsesContentPartAddedEvent' }),
)

export type ResponsesContentPartAddedEvent = v.InferOutput<
  typeof ResponsesContentPartAddedEventSchema
>

export const ResponsesContentPartDoneEventSchema = v.pipe(
  v.looseObject({
    content_index: v.pipe(v.number(), v.integer()),
    item_id: v.string(),
    output_index: v.pipe(v.number(), v.integer()),
    part: v.union([
      ResponsesOutputTextSchema,
      ResponsesOutputRefusalSchema,
      ResponsesPartReasoningTextSchema,
    ]),
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.content_part.done'),
  }),
  v.metadata({ ref: 'ResponsesContentPartDoneEvent' }),
)

export type ResponsesContentPartDoneEvent = v.InferOutput<
  typeof ResponsesContentPartDoneEventSchema
>

export const ResponsesErrorEventSchema = v.pipe(
  v.looseObject({
    code: v.optional(v.union([v.string(), v.null()]), null),
    message: v.string(),
    param: v.optional(v.union([v.string(), v.null()]), null),
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('error'),
  }),
  v.metadata({ ref: 'ResponsesErrorEvent' }),
)

export type ResponsesErrorEvent = v.InferOutput<typeof ResponsesErrorEventSchema>

export const ResponsesFunctionCallArgumentsDeltaEventSchema = v.pipe(
  v.looseObject({
    delta: v.string(),
    item_id: v.string(),
    output_index: v.pipe(v.number(), v.integer()),
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.function_call_arguments.delta'),
  }),
  v.metadata({ ref: 'ResponsesFunctionCallArgumentsDeltaEvent' }),
)

export type ResponsesFunctionCallArgumentsDeltaEvent = v.InferOutput<
  typeof ResponsesFunctionCallArgumentsDeltaEventSchema
>

export const ResponsesFunctionCallArgumentsDoneEventSchema = v.pipe(
  v.looseObject({
    arguments: v.string(),
    item_id: v.string(),
    output_index: v.pipe(v.number(), v.integer()),
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.function_call_arguments.done'),
  }),
  v.metadata({ ref: 'ResponsesFunctionCallArgumentsDoneEvent' }),
)

export type ResponsesFunctionCallArgumentsDoneEvent = v.InferOutput<
  typeof ResponsesFunctionCallArgumentsDoneEventSchema
>

export const ResponsesInputFileContentSchema = v.pipe(
  v.looseObject({
    type: v.literal('input_file'),
    detail: v.optional(v.union([v.picklist(['auto', 'low', 'high']), v.null()])),
    file_data: v.optional(v.union([v.string(), v.null()])),
    file_id: v.optional(v.union([v.string(), v.null()])),
    file_url: v.optional(v.union([v.string(), v.null()])),
    filename: v.optional(v.union([v.string(), v.null()])),
    prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
  }),
  v.metadata({ ref: 'ResponsesInputFileContent' }),
)

export type ResponsesInputFileContent = v.InferOutput<typeof ResponsesInputFileContentSchema>

export const ResponsesInputImageContentSchema = v.pipe(
  v.looseObject({
    type: v.literal('input_image'),
    detail: v.optional(v.union([v.picklist(['low', 'high', 'auto', 'original']), v.null()])),
    file_id: v.optional(v.union([v.string(), v.null()])),
    image_url: v.optional(v.union([v.string(), v.null()])),
    prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
  }),
  v.metadata({ ref: 'ResponsesInputImageContent' }),
)

export type ResponsesInputImageContent = v.InferOutput<typeof ResponsesInputImageContentSchema>

export const ResponsesInputTextContentSchema = v.pipe(
  v.looseObject({
    text: v.string(),
    type: v.literal('input_text'),
    prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
  }),
  v.metadata({ ref: 'ResponsesInputTextContent' }),
)

export type ResponsesInputTextContent = v.InferOutput<typeof ResponsesInputTextContentSchema>

export const ResponsesReasoningTextDeltaEventSchema = v.pipe(
  v.looseObject({
    content_index: v.pipe(v.number(), v.integer()),
    delta: v.string(),
    item_id: v.string(),
    output_index: v.pipe(v.number(), v.integer()),
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.reasoning_text.delta'),
  }),
  v.metadata({ ref: 'ResponsesReasoningTextDeltaEvent' }),
)

export type ResponsesReasoningTextDeltaEvent = v.InferOutput<
  typeof ResponsesReasoningTextDeltaEventSchema
>

export const ResponsesReasoningTextDoneEventSchema = v.pipe(
  v.looseObject({
    content_index: v.pipe(v.number(), v.integer()),
    item_id: v.string(),
    output_index: v.pipe(v.number(), v.integer()),
    sequence_number: v.pipe(v.number(), v.integer()),
    text: v.string(),
    type: v.literal('response.reasoning_text.done'),
  }),
  v.metadata({ ref: 'ResponsesReasoningTextDoneEvent' }),
)

export type ResponsesReasoningTextDoneEvent = v.InferOutput<
  typeof ResponsesReasoningTextDoneEventSchema
>

export const ResponsesTextDeltaEventLogprobTopLogprobSchema = v.pipe(
  v.looseObject({
    token: v.optional(v.union([v.string(), v.null()]), null),
    logprob: v.optional(v.union([v.number(), v.null()]), null),
  }),
  v.metadata({ ref: 'ResponsesTextDeltaEventLogprobTopLogprob' }),
)

export type ResponsesTextDeltaEventLogprobTopLogprob = v.InferOutput<
  typeof ResponsesTextDeltaEventLogprobTopLogprobSchema
>

export const ResponsesTextDeltaEventLogprobSchema = v.pipe(
  v.looseObject({
    token: v.string(),
    logprob: v.number(),
    top_logprobs: v.optional(
      v.union([v.array(ResponsesTextDeltaEventLogprobTopLogprobSchema), v.null()]),
      null,
    ),
  }),
  v.metadata({ ref: 'ResponsesTextDeltaEventLogprob' }),
)

export type ResponsesTextDeltaEventLogprob = v.InferOutput<
  typeof ResponsesTextDeltaEventLogprobSchema
>

export const ResponsesTextDeltaEventSchema = v.pipe(
  v.looseObject({
    content_index: v.pipe(v.number(), v.integer()),
    delta: v.string(),
    item_id: v.string(),
    logprobs: v.array(ResponsesTextDeltaEventLogprobSchema),
    output_index: v.pipe(v.number(), v.integer()),
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.output_text.delta'),
  }),
  v.metadata({ ref: 'ResponsesTextDeltaEvent' }),
)

export type ResponsesTextDeltaEvent = v.InferOutput<typeof ResponsesTextDeltaEventSchema>

export const ResponsesTextDoneEventLogprobTopLogprobSchema = v.pipe(
  v.looseObject({
    token: v.optional(v.union([v.string(), v.null()]), null),
    logprob: v.optional(v.union([v.number(), v.null()]), null),
  }),
  v.metadata({ ref: 'ResponsesTextDoneEventLogprobTopLogprob' }),
)

export type ResponsesTextDoneEventLogprobTopLogprob = v.InferOutput<
  typeof ResponsesTextDoneEventLogprobTopLogprobSchema
>

export const ResponsesTextDoneEventLogprobSchema = v.pipe(
  v.looseObject({
    token: v.string(),
    logprob: v.number(),
    top_logprobs: v.optional(
      v.union([v.array(ResponsesTextDoneEventLogprobTopLogprobSchema), v.null()]),
      null,
    ),
  }),
  v.metadata({ ref: 'ResponsesTextDoneEventLogprob' }),
)

export type ResponsesTextDoneEventLogprob = v.InferOutput<
  typeof ResponsesTextDoneEventLogprobSchema
>

export const ResponsesTextDoneEventSchema = v.pipe(
  v.looseObject({
    content_index: v.pipe(v.number(), v.integer()),
    item_id: v.string(),
    logprobs: v.array(ResponsesTextDoneEventLogprobSchema),
    output_index: v.pipe(v.number(), v.integer()),
    sequence_number: v.pipe(v.number(), v.integer()),
    text: v.string(),
    type: v.literal('response.output_text.done'),
  }),
  v.metadata({ ref: 'ResponsesTextDoneEvent' }),
)

export type ResponsesTextDoneEvent = v.InferOutput<typeof ResponsesTextDoneEventSchema>

export const ResponsesCompletedEventSchema = v.pipe(
  v.looseObject({
    response: CreateResponseResponseSchema,
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.completed'),
  }),
  v.metadata({ ref: 'ResponsesCompletedEvent' }),
)

export type ResponsesCompletedEvent = v.InferOutput<typeof ResponsesCompletedEventSchema>

export const ResponsesCreatedEventSchema = v.pipe(
  v.looseObject({
    response: CreateResponseResponseSchema,
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.created'),
  }),
  v.metadata({ ref: 'ResponsesCreatedEvent' }),
)

export type ResponsesCreatedEvent = v.InferOutput<typeof ResponsesCreatedEventSchema>

export const ResponsesFailedEventSchema = v.pipe(
  v.looseObject({
    response: CreateResponseResponseSchema,
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.failed'),
  }),
  v.metadata({ ref: 'ResponsesFailedEvent' }),
)

export type ResponsesFailedEvent = v.InferOutput<typeof ResponsesFailedEventSchema>

export const ResponsesInProgressEventSchema = v.pipe(
  v.looseObject({
    response: CreateResponseResponseSchema,
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.in_progress'),
  }),
  v.metadata({ ref: 'ResponsesInProgressEvent' }),
)

export type ResponsesInProgressEvent = v.InferOutput<typeof ResponsesInProgressEventSchema>

export const ResponsesIncompleteEventSchema = v.pipe(
  v.looseObject({
    response: CreateResponseResponseSchema,
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.incomplete'),
  }),
  v.metadata({ ref: 'ResponsesIncompleteEvent' }),
)

export type ResponsesIncompleteEvent = v.InferOutput<typeof ResponsesIncompleteEventSchema>

export const ResponsesFunctionCallOutputSchema = v.pipe(
  v.looseObject({
    output: v.union([
      v.string(),
      v.array(
        v.union([
          ResponsesInputTextContentSchema,
          ResponsesInputImageContentSchema,
          ResponsesInputFileContentSchema,
        ]),
      ),
    ]),
    type: v.literal('function_call_output'),
    id: v.optional(v.union([v.string(), v.null()])),
    call_id: v.pipe(v.string(), v.minCodePoints(1)),
    caller: v.optional(
      v.union([
        ResponsesFunctionCallOutputCallerDirectSchema,
        ResponsesFunctionCallOutputCallerProgramSchema,
        v.null(),
      ]),
    ),
    name: v.optional(v.union([v.string(), v.null()])),
    namespace: v.optional(v.union([v.string(), v.null()])),
    status: v.optional(v.union([v.picklist(['in_progress', 'completed', 'incomplete']), v.null()])),
  }),
  v.metadata({ ref: 'ResponsesFunctionCallOutput' }),
)

export type ResponsesFunctionCallOutput = v.InferOutput<typeof ResponsesFunctionCallOutputSchema>

export const CountResponseInputTokensRequestSchema = v.pipe(
  v.looseObject({
    model: v.pipe(v.string(), v.minCodePoints(1)),
    input: v.union([
      v.string(),
      v.array(
        v.union([
          ResponsesEasyInputMessageSchema,
          ResponsesMessageSchema,
          ResponsesOutputMessageSchema,
          ResponsesFunctionToolCallSchema,
          ResponsesFunctionCallOutputSchema,
          ResponsesReasoningItemSchema,
        ]),
      ),
    ]),
    instructions: v.optional(v.union([v.string(), v.null()])),
    parallel_tool_calls: v.optional(v.boolean(), true),
    previous_response_id: v.optional(v.null()),
    truncation: v.optional(v.literal('disabled'), 'disabled'),
    tools: v.optional(
      v.array(v.union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema])),
    ),
    tool_choice: v.optional(
      v.union([v.picklist(['none', 'auto', 'required']), ResponsesToolChoiceFunctionSchema]),
      'auto',
    ),
    reasoning: v.optional(v.union([ResponsesSupportedReasoningSchema, v.null()])),
    conversation: v.optional(v.null()),
    prompt: v.optional(v.null()),
    text: v.optional(v.union([ResponsesTextConfigSchema, v.null()])),
  }),
  v.metadata({ ref: 'CountResponseInputTokensRequest' }),
)

export type CountResponseInputTokensRequest = v.InferOutput<
  typeof CountResponseInputTokensRequestSchema
>

export const ResponsesOutputItemAddedEventSchema = v.pipe(
  v.looseObject({
    item: v.union([
      ResponsesOutputMessageSchema,
      ResponsesFunctionToolCallSchema,
      ResponsesReasoningItemSchema,
    ]),
    output_index: v.pipe(v.number(), v.integer()),
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.output_item.added'),
  }),
  v.metadata({ ref: 'ResponsesOutputItemAddedEvent' }),
)

export type ResponsesOutputItemAddedEvent = v.InferOutput<
  typeof ResponsesOutputItemAddedEventSchema
>

export const ResponsesOutputItemDoneEventSchema = v.pipe(
  v.looseObject({
    item: v.union([
      ResponsesOutputMessageSchema,
      ResponsesFunctionToolCallSchema,
      ResponsesReasoningItemSchema,
    ]),
    output_index: v.pipe(v.number(), v.integer()),
    sequence_number: v.pipe(v.number(), v.integer()),
    type: v.literal('response.output_item.done'),
  }),
  v.metadata({ ref: 'ResponsesOutputItemDoneEvent' }),
)

export type ResponsesOutputItemDoneEvent = v.InferOutput<typeof ResponsesOutputItemDoneEventSchema>

export const CreateResponseRequestSchema = v.pipe(
  v.looseObject({
    model: v.pipe(v.string(), v.minCodePoints(1)),
    input: v.union([
      v.string(),
      v.array(
        v.union([
          ResponsesEasyInputMessageSchema,
          ResponsesMessageSchema,
          ResponsesOutputMessageSchema,
          ResponsesFunctionToolCallSchema,
          ResponsesFunctionCallOutputSchema,
          ResponsesReasoningItemSchema,
        ]),
      ),
    ]),
    instructions: v.optional(v.union([v.string(), v.null()])),
    parallel_tool_calls: v.optional(v.boolean(), true),
    previous_response_id: v.optional(v.null()),
    truncation: v.optional(v.literal('disabled'), 'disabled'),
    tools: v.optional(
      v.array(v.union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema])),
    ),
    tool_choice: v.optional(
      v.union([v.picklist(['none', 'auto', 'required']), ResponsesToolChoiceFunctionSchema]),
      'auto',
    ),
    reasoning: v.optional(v.union([ResponsesSupportedReasoningSchema, v.null()])),
    conversation: v.optional(v.null()),
    prompt: v.optional(v.null()),
    text: v.optional(v.union([ResponsesTextConfigSchema, v.null()])),
    background: v.optional(v.literal(false), false),
    stream: v.optional(v.boolean(), false),
    store: v.optional(v.union([v.literal(false), v.null()]), false),
    max_output_tokens: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()]),
    ),
    temperature: v.optional(
      v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1.5)), v.null()]),
    ),
    top_p: v.optional(v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()])),
    metadata: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
    prompt_cache_key: v.optional(v.union([v.string(), v.null()])),
    max_tool_calls: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    moderation: v.optional(v.null()),
    top_logprobs: v.optional(v.union([v.literal(0), v.null()])),
  }),
  v.metadata({ ref: 'CreateResponseRequest' }),
)

export type CreateResponseRequest = v.InferOutput<typeof CreateResponseRequestSchema>

export const ResponsesStreamFrameSchema = v.pipe(
  v.object({
    event: v.string(),
    data: v.union([
      v.intersect([ResponsesCreatedEventSchema, v.object({ type: v.literal('response.created') })]),
      v.intersect([
        ResponsesInProgressEventSchema,
        v.object({ type: v.literal('response.in_progress') }),
      ]),
      v.intersect([
        ResponsesCompletedEventSchema,
        v.object({ type: v.literal('response.completed') }),
      ]),
      v.intersect([
        ResponsesIncompleteEventSchema,
        v.object({ type: v.literal('response.incomplete') }),
      ]),
      v.intersect([ResponsesFailedEventSchema, v.object({ type: v.literal('response.failed') })]),
      v.intersect([ResponsesErrorEventSchema, v.object({ type: v.literal('error') })]),
      v.intersect([
        ResponsesOutputItemAddedEventSchema,
        v.object({ type: v.literal('response.output_item.added') }),
      ]),
      v.intersect([
        ResponsesOutputItemDoneEventSchema,
        v.object({ type: v.literal('response.output_item.done') }),
      ]),
      v.intersect([
        ResponsesContentPartAddedEventSchema,
        v.object({ type: v.literal('response.content_part.added') }),
      ]),
      v.intersect([
        ResponsesContentPartDoneEventSchema,
        v.object({ type: v.literal('response.content_part.done') }),
      ]),
      v.intersect([
        ResponsesTextDeltaEventSchema,
        v.object({ type: v.literal('response.output_text.delta') }),
      ]),
      v.intersect([
        ResponsesTextDoneEventSchema,
        v.object({ type: v.literal('response.output_text.done') }),
      ]),
      v.intersect([
        ResponsesReasoningTextDeltaEventSchema,
        v.object({ type: v.literal('response.reasoning_text.delta') }),
      ]),
      v.intersect([
        ResponsesReasoningTextDoneEventSchema,
        v.object({ type: v.literal('response.reasoning_text.done') }),
      ]),
      v.intersect([
        ResponsesFunctionCallArgumentsDeltaEventSchema,
        v.object({ type: v.literal('response.function_call_arguments.delta') }),
      ]),
      v.intersect([
        ResponsesFunctionCallArgumentsDoneEventSchema,
        v.object({ type: v.literal('response.function_call_arguments.done') }),
      ]),
    ]),
  }),
  v.metadata({ ref: 'ResponsesStreamFrame' }),
)

export type ResponsesStreamFrame = v.InferOutput<typeof ResponsesStreamFrameSchema>

export const ClientSecretSchema = v.pipe(
  v.object({
    value: v.string(),
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'ClientSecret' }),
)

export type ClientSecret = v.InferOutput<typeof ClientSecretSchema>

export const ClientSessionPurposeSchema = v.pipe(
  v.pipe(v.literal('realtime'), v.description('Supported purposes for client sessions.')),
  v.metadata({ ref: 'ClientSessionPurpose' }),
)

export type ClientSessionPurpose = v.InferOutput<typeof ClientSessionPurposeSchema>

export const SortOrderSchema = v.pipe(
  v.pipe(
    v.picklist(['asc', 'desc']),
    v.description('Direction to sort a service-account listing by creation time.'),
  ),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const APIKeyAuthSchema = v.pipe(
  v.strictObject({ type: v.optional(v.literal('api-key'), 'api-key'), value: v.string() }),
  v.metadata({ ref: 'APIKeyAuth' }),
)

export type APIKeyAuth = v.InferOutput<typeof APIKeyAuthSchema>

export const FunctionSchema = v.pipe(
  v.strictObject({
    name: v.string(),
    description: v.optional(v.string(), ''),
    strict: v.optional(v.boolean(), false),
    parameters: v.any(),
  }),
  v.metadata({ ref: 'Function' }),
)

export type Function = v.InferOutput<typeof FunctionSchema>

export const FunctionToolSchema = v.pipe(
  v.strictObject({ type: v.optional(v.literal('function'), 'function'), function: FunctionSchema }),
  v.metadata({ ref: 'FunctionTool' }),
)

export type FunctionTool = v.InferOutput<typeof FunctionToolSchema>

export const ToolConfigurationSchema = v.pipe(
  v.partial(
    v.strictObject({
      exclude: v.union([v.array(v.string()), v.null()]),
      include: v.union([v.array(v.string()), v.null()]),
      requires_confirmation: v.union([v.array(v.string()), v.null()]),
    }),
  ),
  v.metadata({ ref: 'ToolConfiguration' }),
)

export type ToolConfiguration = v.InferOutput<typeof ToolConfigurationSchema>

export const WebSearchToolSchema = v.pipe(
  v.strictObject({
    tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
    type: v.optional(v.literal('web_search'), 'web_search'),
  }),
  v.metadata({ ref: 'WebSearchTool' }),
)

export type WebSearchTool = v.InferOutput<typeof WebSearchToolSchema>

export const WebSearchPremiumToolSchema = v.pipe(
  v.strictObject({
    tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
    type: v.optional(v.literal('web_search_premium'), 'web_search_premium'),
  }),
  v.metadata({ ref: 'WebSearchPremiumTool' }),
)

export type WebSearchPremiumTool = v.InferOutput<typeof WebSearchPremiumToolSchema>

export const CodeInterpreterToolSchema = v.pipe(
  v.strictObject({
    tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
    type: v.optional(v.literal('code_interpreter'), 'code_interpreter'),
  }),
  v.metadata({ ref: 'CodeInterpreterTool' }),
)

export type CodeInterpreterTool = v.InferOutput<typeof CodeInterpreterToolSchema>

export const ImageGenerationToolSchema = v.pipe(
  v.strictObject({
    tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
    type: v.optional(v.literal('image_generation'), 'image_generation'),
  }),
  v.metadata({ ref: 'ImageGenerationTool' }),
)

export type ImageGenerationTool = v.InferOutput<typeof ImageGenerationToolSchema>

export const DocumentLibraryToolSchema = v.pipe(
  v.strictObject({
    tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
    type: v.optional(v.literal('document_library'), 'document_library'),
    library_ids: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('Ids of the library in which to search.'),
    ),
  }),
  v.metadata({ ref: 'DocumentLibraryTool' }),
)

export type DocumentLibraryTool = v.InferOutput<typeof DocumentLibraryToolSchema>

export const OAuth2TokenAuthSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('oauth2-token'), 'oauth2-token'),
    value: v.string(),
  }),
  v.metadata({ ref: 'OAuth2TokenAuth' }),
)

export type OAuth2TokenAuth = v.InferOutput<typeof OAuth2TokenAuthSchema>

export const CustomConnectorSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('connector'), 'connector'),
    connector_id: v.string(),
    authorization: v.optional(
      v.pipe(
        v.union([
          v.union([
            v.intersect([OAuth2TokenAuthSchema, v.object({ type: v.literal('oauth2-token') })]),
            v.intersect([APIKeyAuthSchema, v.object({ type: v.literal('api-key') })]),
          ]),
          v.null(),
        ]),
        v.description(
          'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
  }),
  v.metadata({ ref: 'CustomConnector' }),
)

export type CustomConnector = v.InferOutput<typeof CustomConnectorSchema>

export const CompletionArgsStopSchema = v.pipe(
  v.union([v.string(), v.array(v.string()), v.null()]),
  v.metadata({ ref: 'CompletionArgsStop' }),
)

export type CompletionArgsStop = v.InferOutput<typeof CompletionArgsStopSchema>

export const PredictionSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.optional(v.literal('content'), 'content'),
      content: v.optional(v.string(), ''),
    }),
    v.description(
      'Enable users to specify an expected completion, optimizing response times by leveraging known or predictable content.',
    ),
  ),
  v.metadata({ ref: 'Prediction' }),
)

export type Prediction = v.InferOutput<typeof PredictionSchema>

export const ResponseFormatsSchema = v.pipe(
  v.picklist(['text', 'json_object', 'json_schema']),
  v.metadata({ ref: 'ResponseFormats' }),
)

export type ResponseFormats = v.InferOutput<typeof ResponseFormatsSchema>

export const JsonSchemaSchema = v.pipe(
  v.strictObject({
    name: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    schema: v.any(),
    strict: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'JsonSchema' }),
)

export type JsonSchema = v.InferOutput<typeof JsonSchemaSchema>

export const ResponseFormatSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.optional(ResponseFormatsSchema, 'text'),
      json_schema: v.optional(v.union([JsonSchemaSchema, v.null()])),
    }),
    v.description(
      'Specify the format that the model must output. By default it will use `{ "type": "text" }`. Setting to `{ "type": "json_object" }` enables JSON mode, which guarantees the message the model generates is in JSON. When using JSON mode you MUST also instruct the model to produce JSON yourself with a system or a user message. Setting to `{ "type": "json_schema" }` enables JSON schema mode, which guarantees the message the model generates is in JSON and follows the schema you provide. Note: on third-party models (for example GLM), the schema is still enforced, but field descriptions may not influence the output; put field-level requirements in the prompt.',
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ResponseFormat' }),
)

export type ResponseFormat = v.InferOutput<typeof ResponseFormatSchema>

export const ToolChoiceEnumSchema = v.pipe(
  v.picklist(['auto', 'none', 'any', 'required']),
  v.metadata({ ref: 'ToolChoiceEnum' }),
)

export type ToolChoiceEnum = v.InferOutput<typeof ToolChoiceEnumSchema>

export const ReasoningEffortSchema = v.pipe(
  v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']),
  v.metadata({ ref: 'ReasoningEffort' }),
)

export type ReasoningEffort = v.InferOutput<typeof ReasoningEffortSchema>

export const CompletionArgsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      stop: v.optional(CompletionArgsStopSchema),
      presence_penalty: v.optional(
        v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
      ),
      frequency_penalty: v.optional(
        v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
      ),
      temperature: v.optional(
        v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
      ),
      top_p: v.optional(v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()])),
      max_tokens: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
      random_seed: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
      prediction: v.optional(v.union([PredictionSchema, v.null()])),
      response_format: v.optional(v.union([ResponseFormatSchema, v.null()])),
      tool_choice: v.optional(ToolChoiceEnumSchema, 'auto'),
      reasoning_effort: v.optional(v.union([ReasoningEffortSchema, v.null()])),
    }),
    v.description('White-listed arguments from the completion API'),
  ),
  v.metadata({ ref: 'CompletionArgs' }),
)

export type CompletionArgs = v.InferOutput<typeof CompletionArgsSchema>

export const ModerationLLMV1CategoryThresholdsSchema = v.pipe(
  v.partial(
    v.object({
      sexual: v.union([v.number(), v.null()]),
      hate_and_discrimination: v.union([v.number(), v.null()]),
      violence_and_threats: v.union([v.number(), v.null()]),
      dangerous_and_criminal_content: v.union([v.number(), v.null()]),
      selfharm: v.union([v.number(), v.null()]),
      health: v.union([v.number(), v.null()]),
      financial: v.union([v.number(), v.null()]),
      law: v.union([v.number(), v.null()]),
      pii: v.union([v.number(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'ModerationLLMV1CategoryThresholds' }),
)

export type ModerationLLMV1CategoryThresholds = v.InferOutput<
  typeof ModerationLLMV1CategoryThresholdsSchema
>

export const ModerationLLMActionSchema = v.pipe(
  v.picklist(['none', 'block']),
  v.metadata({ ref: 'ModerationLLMAction' }),
)

export type ModerationLLMAction = v.InferOutput<typeof ModerationLLMActionSchema>

export const ModerationLLMV1ConfigSchema = v.pipe(
  v.object({
    model_name: v.pipe(
      v.optional(v.string(), 'mistral-moderation-2411'),
      v.description('Override model name. Should be omitted in general.'),
    ),
    custom_category_thresholds: v.optional(
      v.union([ModerationLLMV1CategoryThresholdsSchema, v.null()]),
    ),
    ignore_other_categories: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
      ),
    ),
    action: v.pipe(
      v.optional(ModerationLLMActionSchema, 'none'),
      v.description('Action to take if any score is above the threshold for any category.'),
    ),
  }),
  v.metadata({ ref: 'ModerationLLMV1Config' }),
)

export type ModerationLLMV1Config = v.InferOutput<typeof ModerationLLMV1ConfigSchema>

export const ModerationLLMV2CategoryThresholdsSchema = v.pipe(
  v.partial(
    v.object({
      sexual: v.union([v.number(), v.null()]),
      hate_and_discrimination: v.union([v.number(), v.null()]),
      violence_and_threats: v.union([v.number(), v.null()]),
      dangerous: v.union([v.number(), v.null()]),
      criminal: v.union([v.number(), v.null()]),
      selfharm: v.union([v.number(), v.null()]),
      health: v.union([v.number(), v.null()]),
      financial: v.union([v.number(), v.null()]),
      law: v.union([v.number(), v.null()]),
      pii: v.union([v.number(), v.null()]),
      jailbreaking: v.union([v.number(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'ModerationLLMV2CategoryThresholds' }),
)

export type ModerationLLMV2CategoryThresholds = v.InferOutput<
  typeof ModerationLLMV2CategoryThresholdsSchema
>

export const ModerationLLMV2ConfigSchema = v.pipe(
  v.object({
    model_name: v.pipe(
      v.optional(v.string(), 'mistral-moderation-2603'),
      v.description('Override model name. Should be omitted in general.'),
    ),
    custom_category_thresholds: v.optional(
      v.union([ModerationLLMV2CategoryThresholdsSchema, v.null()]),
    ),
    ignore_other_categories: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
      ),
    ),
    action: v.pipe(
      v.optional(ModerationLLMActionSchema, 'none'),
      v.description('Action to take if any score is above the threshold for any category.'),
    ),
  }),
  v.metadata({ ref: 'ModerationLLMV2Config' }),
)

export type ModerationLLMV2Config = v.InferOutput<typeof ModerationLLMV2ConfigSchema>

export const GuardrailConfigSchema = v.pipe(
  v.object({
    block_on_error: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, return HTTP 403 and block request in the event of a server-side error',
      ),
    ),
    moderation_llm_v1: v.optional(v.union([ModerationLLMV1ConfigSchema, v.null()])),
    moderation_llm_v2: v.optional(v.union([ModerationLLMV2ConfigSchema, v.null()])),
  }),
  v.metadata({ ref: 'GuardrailConfig' }),
)

export type GuardrailConfig = v.InferOutput<typeof GuardrailConfigSchema>

export const AgentSchema = v.pipe(
  v.strictObject({
    instructions: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Instruction prompt the model will follow during the conversation.'),
      ),
    ),
    tools: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
            v.intersect([WebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
            v.intersect([
              WebSearchPremiumToolSchema,
              v.object({ type: v.literal('web_search_premium') }),
            ]),
            v.intersect([
              CodeInterpreterToolSchema,
              v.object({ type: v.literal('code_interpreter') }),
            ]),
            v.intersect([
              ImageGenerationToolSchema,
              v.object({ type: v.literal('image_generation') }),
            ]),
            v.intersect([
              DocumentLibraryToolSchema,
              v.object({ type: v.literal('document_library') }),
            ]),
            v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
          ]),
        ),
        v.description('List of tools which are available to the model during the conversation.'),
      ),
    ),
    completion_args: v.optional(
      v.pipe(
        CompletionArgsSchema,
        v.description(
          'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
        ),
      ),
    ),
    guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
    model: v.string(),
    name: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    handoffs: v.optional(v.union([v.pipe(v.array(v.string()), v.minLength(1)), v.null()])),
    metadata: v.optional(v.union([MetadataDictSchema, v.null()])),
    object: v.optional(v.literal('agent'), 'agent'),
    id: v.string(),
    version: v.pipe(v.number(), v.integer()),
    versions: v.array(v.pipe(v.number(), v.integer())),
    owner_id: v.optional(v.union([v.string(), v.null()])),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deployment_chat: v.boolean(),
    source: v.string(),
    version_message: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'Agent' }),
)

export type Agent = v.InferOutput<typeof AgentSchema>

export const AgentAliasResponseSchema = v.pipe(
  v.strictObject({
    alias: v.string(),
    version: v.pipe(v.number(), v.integer()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'AgentAliasResponse' }),
)

export type AgentAliasResponse = v.InferOutput<typeof AgentAliasResponseSchema>

export const AgentConversationSchema = v.pipe(
  v.strictObject({
    name: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Name given to the conversation.')),
    ),
    description: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Description of the what the conversation is about.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.union([MetadataDictSchema, v.null()]),
        v.description('Custom metadata for the conversation.'),
      ),
    ),
    object: v.optional(v.literal('conversation'), 'conversation'),
    id: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    agent_id: v.string(),
    agent_version: v.optional(v.union([v.string(), v.pipe(v.number(), v.integer()), v.null()])),
  }),
  v.metadata({ ref: 'AgentConversation' }),
)

export type AgentConversation = v.InferOutput<typeof AgentConversationSchema>

export const AgentHandoffEntrySchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('entry'), 'entry'),
    type: v.optional(v.literal('agent.handoff'), 'agent.handoff'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    id: v.optional(v.string()),
    previous_agent_id: v.string(),
    previous_agent_name: v.string(),
    next_agent_id: v.string(),
    next_agent_name: v.string(),
  }),
  v.metadata({ ref: 'AgentHandoffEntry' }),
)

export type AgentHandoffEntry = v.InferOutput<typeof AgentHandoffEntrySchema>

export const AgentListPageSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('list'), 'list'),
    data: v.array(AgentSchema),
    next_page_token: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'AgentListPage' }),
)

export type AgentListPage = v.InferOutput<typeof AgentListPageSchema>

export const BuiltInConnectorsSchema = v.pipe(
  v.picklist([
    'web_search',
    'web_search_premium',
    'code_interpreter',
    'image_generation',
    'document_library',
    'mistral_mcp',
  ]),
  v.metadata({ ref: 'BuiltInConnectors' }),
)

export type BuiltInConnectors = v.InferOutput<typeof BuiltInConnectorsSchema>

export const TextChunkSchema = v.pipe(
  v.strictObject({ type: v.optional(v.literal('text'), 'text'), text: v.string() }),
  v.metadata({ ref: 'TextChunk' }),
)

export type TextChunk = v.InferOutput<typeof TextChunkSchema>

export const ImageDetailSchema = v.pipe(
  v.picklist(['low', 'auto', 'high']),
  v.metadata({ ref: 'ImageDetail' }),
)

export type ImageDetail = v.InferOutput<typeof ImageDetailSchema>

export const ImageURLSchema = v.pipe(
  v.strictObject({ url: v.string(), detail: v.optional(v.union([ImageDetailSchema, v.null()])) }),
  v.metadata({ ref: 'ImageURL' }),
)

export type ImageURL = v.InferOutput<typeof ImageURLSchema>

export const ImageURLChunkSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.optional(v.literal('image_url'), 'image_url'),
      image_url: v.union([ImageURLSchema, v.string()]),
    }),
    v.description('{"type":"image_url","image_url":"data:image/png;base64,iVBORw0"}'),
  ),
  v.metadata({ ref: 'ImageURLChunk' }),
)

export type ImageURLChunk = v.InferOutput<typeof ImageURLChunkSchema>

export const ToolFileChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('tool_file'), 'tool_file'),
    tool: v.union([BuiltInConnectorsSchema, v.string()]),
    file_id: v.string(),
    file_name: v.optional(v.union([v.string(), v.null()])),
    file_type: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'ToolFileChunk' }),
)

export type ToolFileChunk = v.InferOutput<typeof ToolFileChunkSchema>

export const DocumentURLChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('document_url'), 'document_url'),
    document_url: v.string(),
    document_name: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('The filename of the document')),
    ),
  }),
  v.metadata({ ref: 'DocumentURLChunk' }),
)

export type DocumentURLChunk = v.InferOutput<typeof DocumentURLChunkSchema>

export const ToolReferenceChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('tool_reference'), 'tool_reference'),
    tool: v.union([BuiltInConnectorsSchema, v.string()]),
    title: v.string(),
    url: v.optional(v.union([v.string(), v.null()])),
    favicon: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'ToolReferenceChunk' }),
)

export type ToolReferenceChunk = v.InferOutput<typeof ToolReferenceChunkSchema>

export const ReferenceChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('reference'), 'reference'),
    reference_ids: v.array(v.union([v.pipe(v.number(), v.integer()), v.string()])),
  }),
  v.metadata({ ref: 'ReferenceChunk' }),
)

export type ReferenceChunk = v.InferOutput<typeof ReferenceChunkSchema>

export const ThinkChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('thinking'), 'thinking'),
    thinking: v.array(v.union([TextChunkSchema, ToolReferenceChunkSchema, ReferenceChunkSchema])),
    signature: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Signature to replay some reasoning blocks across turns.'),
      ),
    ),
    closed: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether the thinking chunk is closed or not. Currently only used for prefixing.',
      ),
    ),
  }),
  v.metadata({ ref: 'ThinkChunk' }),
)

export type ThinkChunk = v.InferOutput<typeof ThinkChunkSchema>

export const MessageInputContentChunksSchema = v.pipe(
  v.array(
    v.union([
      TextChunkSchema,
      ImageURLChunkSchema,
      ToolFileChunkSchema,
      DocumentURLChunkSchema,
      ThinkChunkSchema,
    ]),
  ),
  v.metadata({ ref: 'MessageInputContentChunks' }),
)

export type MessageInputContentChunks = v.InferOutput<typeof MessageInputContentChunksSchema>

export const MessageInputEntrySchema = v.pipe(
  v.pipe(
    v.strictObject({
      object: v.optional(v.literal('entry'), 'entry'),
      type: v.optional(v.literal('message.input'), 'message.input'),
      created_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      completed_at: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      id: v.optional(v.string()),
      role: v.picklist(['assistant', 'user']),
      content: v.union([v.string(), MessageInputContentChunksSchema]),
      prefix: v.optional(v.boolean(), false),
    }),
    v.description('Representation of an input message inside the conversation.'),
  ),
  v.metadata({ ref: 'MessageInputEntry' }),
)

export type MessageInputEntry = v.InferOutput<typeof MessageInputEntrySchema>

export const MessageOutputContentChunksSchema = v.pipe(
  v.array(
    v.union([
      TextChunkSchema,
      ImageURLChunkSchema,
      ToolFileChunkSchema,
      DocumentURLChunkSchema,
      ThinkChunkSchema,
      ToolReferenceChunkSchema,
    ]),
  ),
  v.metadata({ ref: 'MessageOutputContentChunks' }),
)

export type MessageOutputContentChunks = v.InferOutput<typeof MessageOutputContentChunksSchema>

export const MessageOutputEntrySchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('entry'), 'entry'),
    type: v.optional(v.literal('message.output'), 'message.output'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    agent_id: v.optional(v.union([v.string(), v.null()])),
    model: v.optional(v.union([v.string(), v.null()])),
    id: v.optional(v.string()),
    role: v.optional(v.literal('assistant'), 'assistant'),
    content: v.union([v.string(), MessageOutputContentChunksSchema]),
  }),
  v.metadata({ ref: 'MessageOutputEntry' }),
)

export type MessageOutputEntry = v.InferOutput<typeof MessageOutputEntrySchema>

export const FunctionResultEntrySchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('entry'), 'entry'),
    type: v.optional(v.literal('function.result'), 'function.result'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    id: v.optional(v.string()),
    tool_call_id: v.string(),
    result: v.string(),
  }),
  v.metadata({ ref: 'FunctionResultEntry' }),
)

export type FunctionResultEntry = v.InferOutput<typeof FunctionResultEntrySchema>

export const FunctionCallEntryArgumentsSchema = v.pipe(
  v.union([v.any(), v.string()]),
  v.metadata({ ref: 'FunctionCallEntryArguments' }),
)

export type FunctionCallEntryArguments = v.InferOutput<typeof FunctionCallEntryArgumentsSchema>

export const FunctionCallEntrySchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('entry'), 'entry'),
    type: v.optional(v.literal('function.call'), 'function.call'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    agent_id: v.optional(v.union([v.string(), v.null()])),
    model: v.optional(v.union([v.string(), v.null()])),
    id: v.optional(v.string()),
    tool_call_id: v.string(),
    name: v.string(),
    arguments: FunctionCallEntryArgumentsSchema,
    confirmation_status: v.optional(
      v.union([v.picklist(['pending', 'allowed', 'denied']), v.null()]),
    ),
  }),
  v.metadata({ ref: 'FunctionCallEntry' }),
)

export type FunctionCallEntry = v.InferOutput<typeof FunctionCallEntrySchema>

export const ToolExecutionInfoSchema = v.pipe(v.any(), v.metadata({ ref: 'ToolExecutionInfo' }))

export type ToolExecutionInfo = v.InferOutput<typeof ToolExecutionInfoSchema>

export const ToolExecutionEntrySchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('entry'), 'entry'),
    type: v.optional(v.literal('tool.execution'), 'tool.execution'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    agent_id: v.optional(v.union([v.string(), v.null()])),
    model: v.optional(v.union([v.string(), v.null()])),
    id: v.optional(v.string()),
    name: v.union([BuiltInConnectorsSchema, v.string()]),
    arguments: v.string(),
    info: v.optional(ToolExecutionInfoSchema),
  }),
  v.metadata({ ref: 'ToolExecutionEntry' }),
)

export type ToolExecutionEntry = v.InferOutput<typeof ToolExecutionEntrySchema>

export const InputEntriesSchema = v.pipe(
  v.array(
    v.union([
      MessageInputEntrySchema,
      MessageOutputEntrySchema,
      FunctionResultEntrySchema,
      FunctionCallEntrySchema,
      ToolExecutionEntrySchema,
      AgentHandoffEntrySchema,
    ]),
  ),
  v.metadata({ ref: 'InputEntries' }),
)

export type InputEntries = v.InferOutput<typeof InputEntriesSchema>

export const ConversationInputsSchema = v.pipe(
  v.union([v.string(), InputEntriesSchema]),
  v.metadata({ ref: 'ConversationInputs' }),
)

export type ConversationInputs = v.InferOutput<typeof ConversationInputsSchema>

export const ToolCallConfirmationSchema = v.pipe(
  v.strictObject({ tool_call_id: v.string(), confirmation: v.picklist(['allow', 'deny']) }),
  v.metadata({ ref: 'ToolCallConfirmation' }),
)

export type ToolCallConfirmation = v.InferOutput<typeof ToolCallConfirmationSchema>

export const AppendConversationRequestSchema = v.pipe(
  v.strictObject({
    inputs: v.optional(ConversationInputsSchema),
    stream: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
      ),
    ),
    store: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to store the results into our servers or not.'),
    ),
    handoff_execution: v.optional(v.picklist(['client', 'server']), 'server'),
    completion_args: v.optional(
      v.pipe(
        CompletionArgsSchema,
        v.description(
          'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
        ),
      ),
    ),
    tool_confirmations: v.optional(v.union([v.array(ToolCallConfirmationSchema), v.null()])),
  }),
  v.metadata({ ref: 'AppendConversationRequest' }),
)

export type AppendConversationRequest = v.InferOutput<typeof AppendConversationRequestSchema>

export const ConversationAppendRequestSchema = v.pipe(
  v.intersect([
    AppendConversationRequestSchema,
    v.object({ stream: v.optional(v.literal(false), false) }),
  ]),
  v.metadata({ ref: 'ConversationAppendRequest' }),
)

export type ConversationAppendRequest = v.InferOutput<typeof ConversationAppendRequestSchema>

export const ConversationHistorySchema = v.pipe(
  v.pipe(
    v.strictObject({
      object: v.optional(v.literal('conversation.history'), 'conversation.history'),
      conversation_id: v.string(),
      entries: v.array(
        v.union([
          MessageInputEntrySchema,
          MessageOutputEntrySchema,
          FunctionResultEntrySchema,
          FunctionCallEntrySchema,
          ToolExecutionEntrySchema,
          AgentHandoffEntrySchema,
        ]),
      ),
    }),
    v.description('Retrieve all entries in a conversation.'),
  ),
  v.metadata({ ref: 'ConversationHistory' }),
)

export type ConversationHistory = v.InferOutput<typeof ConversationHistorySchema>

export const MessageEntriesSchema = v.pipe(
  v.array(v.union([MessageInputEntrySchema, MessageOutputEntrySchema])),
  v.metadata({ ref: 'MessageEntries' }),
)

export type MessageEntries = v.InferOutput<typeof MessageEntriesSchema>

export const ConversationMessagesSchema = v.pipe(
  v.pipe(
    v.strictObject({
      object: v.optional(v.literal('conversation.messages'), 'conversation.messages'),
      conversation_id: v.string(),
      messages: MessageEntriesSchema,
    }),
    v.description('Similar to the conversation history but only keep the messages'),
  ),
  v.metadata({ ref: 'ConversationMessages' }),
)

export type ConversationMessages = v.InferOutput<typeof ConversationMessagesSchema>

export const RestartConversationRequestSchema = v.pipe(
  v.pipe(
    v.strictObject({
      inputs: v.optional(ConversationInputsSchema),
      stream: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
        ),
      ),
      store: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether to store the results into our servers or not.'),
      ),
      handoff_execution: v.optional(v.picklist(['client', 'server']), 'server'),
      completion_args: v.optional(
        v.pipe(
          CompletionArgsSchema,
          v.description(
            'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
          ),
        ),
      ),
      guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
      metadata: v.optional(
        v.pipe(
          v.union([MetadataDictSchema, v.null()]),
          v.description('Custom metadata for the conversation.'),
        ),
      ),
      from_entry_id: v.string(),
      agent_version: v.optional(
        v.pipe(
          v.union([v.string(), v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Specific version of the agent to use when restarting. If not provided, uses the current version.',
          ),
        ),
      ),
    }),
    v.description('Request to restart a new conversation from a given entry in the conversation.'),
  ),
  v.metadata({ ref: 'RestartConversationRequest' }),
)

export type RestartConversationRequest = v.InferOutput<typeof RestartConversationRequestSchema>

export const ConversationRestartRequestSchema = v.pipe(
  v.intersect([
    RestartConversationRequestSchema,
    v.object({ stream: v.optional(v.literal(false), false) }),
  ]),
  v.metadata({ ref: 'ConversationRestartRequest' }),
)

export type ConversationRestartRequest = v.InferOutput<typeof ConversationRestartRequestSchema>

export const ModelConversationSchema = v.pipe(
  v.strictObject({
    instructions: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Instruction prompt the model will follow during the conversation.'),
      ),
    ),
    tools: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
            v.intersect([WebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
            v.intersect([
              WebSearchPremiumToolSchema,
              v.object({ type: v.literal('web_search_premium') }),
            ]),
            v.intersect([
              CodeInterpreterToolSchema,
              v.object({ type: v.literal('code_interpreter') }),
            ]),
            v.intersect([
              ImageGenerationToolSchema,
              v.object({ type: v.literal('image_generation') }),
            ]),
            v.intersect([
              DocumentLibraryToolSchema,
              v.object({ type: v.literal('document_library') }),
            ]),
            v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
          ]),
        ),
        v.description('List of tools which are available to the model during the conversation.'),
      ),
    ),
    completion_args: v.optional(
      v.pipe(
        CompletionArgsSchema,
        v.description(
          'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
        ),
      ),
    ),
    guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
    name: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Name given to the conversation.')),
    ),
    description: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Description of the what the conversation is about.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.union([MetadataDictSchema, v.null()]),
        v.description('Custom metadata for the conversation.'),
      ),
    ),
    object: v.optional(v.literal('conversation'), 'conversation'),
    id: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    model: v.string(),
  }),
  v.metadata({ ref: 'ModelConversation' }),
)

export type ModelConversation = v.InferOutput<typeof ModelConversationSchema>

export const RequestSourceSchema = v.pipe(
  v.picklist(['api', 'playground', 'agent_builder_v1']),
  v.metadata({ ref: 'RequestSource' }),
)

export type RequestSource = v.InferOutput<typeof RequestSourceSchema>

export const ConversationUsageInfoSchema = v.pipe(
  v.strictObject({
    prompt_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
    completion_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
    total_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
    connector_tokens: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), null),
    connectors: v.optional(
      v.union([v.record(v.string(), v.pipe(v.number(), v.integer())), v.null()]),
      null,
    ),
  }),
  v.metadata({ ref: 'ConversationUsageInfo' }),
)

export type ConversationUsageInfo = v.InferOutput<typeof ConversationUsageInfoSchema>

export const ConversationResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({
      object: v.optional(v.literal('conversation.response'), 'conversation.response'),
      conversation_id: v.string(),
      outputs: v.array(
        v.union([
          MessageOutputEntrySchema,
          ToolExecutionEntrySchema,
          FunctionCallEntrySchema,
          AgentHandoffEntrySchema,
        ]),
      ),
      usage: ConversationUsageInfoSchema,
      guardrails: v.optional(v.union([v.array(v.any()), v.null()]), null),
    }),
    v.description('The response after appending new entries to the conversation.'),
  ),
  v.metadata({ ref: 'ConversationResponse' }),
)

export type ConversationResponse = v.InferOutput<typeof ConversationResponseSchema>

export const ConversationRequestBaseSchema = v.pipe(
  v.object({
    inputs: ConversationInputsSchema,
    stream: v.optional(v.union([v.boolean(), v.null()]), null),
    store: v.optional(v.union([v.boolean(), v.null()]), null),
    handoff_execution: v.optional(v.union([v.picklist(['client', 'server']), v.null()]), null),
    instructions: v.optional(v.union([v.string(), v.null()]), null),
    tools: v.optional(
      v.union([
        v.array(
          v.union([
            v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
            v.intersect([WebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
            v.intersect([
              WebSearchPremiumToolSchema,
              v.object({ type: v.literal('web_search_premium') }),
            ]),
            v.intersect([
              CodeInterpreterToolSchema,
              v.object({ type: v.literal('code_interpreter') }),
            ]),
            v.intersect([
              ImageGenerationToolSchema,
              v.object({ type: v.literal('image_generation') }),
            ]),
            v.intersect([
              DocumentLibraryToolSchema,
              v.object({ type: v.literal('document_library') }),
            ]),
            v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
          ]),
        ),
        v.null(),
      ]),
      null,
    ),
    completion_args: v.optional(v.union([CompletionArgsSchema, v.null()]), null),
    guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()]), null),
    name: v.optional(v.union([v.string(), v.null()]), null),
    description: v.optional(v.union([v.string(), v.null()]), null),
    metadata: v.optional(v.union([MetadataDictSchema, v.null()]), null),
    agent_id: v.optional(v.union([v.string(), v.null()]), null),
    agent_version: v.optional(
      v.union([v.string(), v.pipe(v.number(), v.integer()), v.null()]),
      null,
    ),
    model: v.optional(v.union([v.string(), v.null()]), null),
  }),
  v.metadata({ ref: 'ConversationRequestBase' }),
)

export type ConversationRequestBase = v.InferOutput<typeof ConversationRequestBaseSchema>

export const ConversationRequestSchema = v.pipe(
  v.intersect([
    ConversationRequestBaseSchema,
    v.object({ stream: v.optional(v.literal(false), false) }),
  ]),
  v.metadata({ ref: 'ConversationRequest' }),
)

export type ConversationRequest = v.InferOutput<typeof ConversationRequestSchema>

export const AgentHandoffDoneEventSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('agent.handoff.done'), 'agent.handoff.done'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
    id: v.string(),
    next_agent_id: v.string(),
    next_agent_name: v.string(),
  }),
  v.metadata({ ref: 'AgentHandoffDoneEvent' }),
)

export type AgentHandoffDoneEvent = v.InferOutput<typeof AgentHandoffDoneEventSchema>

export const AgentHandoffStartedEventSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('agent.handoff.started'), 'agent.handoff.started'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
    id: v.string(),
    previous_agent_id: v.string(),
    previous_agent_name: v.string(),
  }),
  v.metadata({ ref: 'AgentHandoffStartedEvent' }),
)

export type AgentHandoffStartedEvent = v.InferOutput<typeof AgentHandoffStartedEventSchema>

export const FunctionCallEventSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('function.call.delta'), 'function.call.delta'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
    id: v.string(),
    model: v.optional(v.union([v.string(), v.null()]), null),
    agent_id: v.optional(v.union([v.string(), v.null()]), null),
    name: v.string(),
    tool_call_id: v.string(),
    arguments: v.string(),
    confirmation_status: v.optional(
      v.union([v.picklist(['pending', 'allowed', 'denied']), v.null()]),
      null,
    ),
  }),
  v.metadata({ ref: 'FunctionCallEvent' }),
)

export type FunctionCallEvent = v.InferOutput<typeof FunctionCallEventSchema>

export const OutputContentChunksSchema = v.pipe(
  v.union([
    TextChunkSchema,
    ImageURLChunkSchema,
    ToolFileChunkSchema,
    DocumentURLChunkSchema,
    ThinkChunkSchema,
    ToolReferenceChunkSchema,
  ]),
  v.metadata({ ref: 'OutputContentChunks' }),
)

export type OutputContentChunks = v.InferOutput<typeof OutputContentChunksSchema>

export const MessageOutputEventSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('message.output.delta'), 'message.output.delta'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
    id: v.string(),
    content_index: v.optional(v.pipe(v.number(), v.integer()), 0),
    model: v.optional(v.union([v.string(), v.null()]), null),
    agent_id: v.optional(v.union([v.string(), v.null()]), null),
    role: v.optional(v.literal('assistant'), 'assistant'),
    content: v.union([v.string(), OutputContentChunksSchema]),
  }),
  v.metadata({ ref: 'MessageOutputEvent' }),
)

export type MessageOutputEvent = v.InferOutput<typeof MessageOutputEventSchema>

export const ResponseDoneEventSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('conversation.response.done'), 'conversation.response.done'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    usage: ConversationUsageInfoSchema,
  }),
  v.metadata({ ref: 'ResponseDoneEvent' }),
)

export type ResponseDoneEvent = v.InferOutput<typeof ResponseDoneEventSchema>

export const ResponseErrorEventSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('conversation.response.error'), 'conversation.response.error'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    message: v.string(),
    code: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'ResponseErrorEvent' }),
)

export type ResponseErrorEvent = v.InferOutput<typeof ResponseErrorEventSchema>

export const ResponseStartedEventSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('conversation.response.started'), 'conversation.response.started'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    conversation_id: v.string(),
  }),
  v.metadata({ ref: 'ResponseStartedEvent' }),
)

export type ResponseStartedEvent = v.InferOutput<typeof ResponseStartedEventSchema>

export const SSETypesSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Server side events sent when streaming a conversation response.'),
  ),
  v.metadata({ ref: 'SSETypes' }),
)

export type SSETypes = v.InferOutput<typeof SSETypesSchema>

export const ToolExecutionDeltaEventSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('tool.execution.delta'), 'tool.execution.delta'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
    id: v.string(),
    name: v.union([BuiltInConnectorsSchema, v.string()]),
    arguments: v.string(),
  }),
  v.metadata({ ref: 'ToolExecutionDeltaEvent' }),
)

export type ToolExecutionDeltaEvent = v.InferOutput<typeof ToolExecutionDeltaEventSchema>

export const ToolExecutionDoneEventSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('tool.execution.done'), 'tool.execution.done'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
    id: v.string(),
    name: v.union([BuiltInConnectorsSchema, v.string()]),
    info: v.optional(ToolExecutionInfoSchema),
  }),
  v.metadata({ ref: 'ToolExecutionDoneEvent' }),
)

export type ToolExecutionDoneEvent = v.InferOutput<typeof ToolExecutionDoneEventSchema>

export const ToolExecutionStartedEventSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('tool.execution.started'), 'tool.execution.started'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
    id: v.string(),
    model: v.optional(v.union([v.string(), v.null()]), null),
    agent_id: v.optional(v.union([v.string(), v.null()]), null),
    name: v.union([BuiltInConnectorsSchema, v.string()]),
    arguments: v.string(),
  }),
  v.metadata({ ref: 'ToolExecutionStartedEvent' }),
)

export type ToolExecutionStartedEvent = v.InferOutput<typeof ToolExecutionStartedEventSchema>

export const ConversationEventsSchema = v.pipe(
  v.object({
    event: SSETypesSchema,
    data: v.union([
      v.intersect([
        ResponseStartedEventSchema,
        v.object({ type: v.literal('conversation.response.started') }),
      ]),
      v.intersect([
        ResponseDoneEventSchema,
        v.object({ type: v.literal('conversation.response.done') }),
      ]),
      v.intersect([
        ResponseErrorEventSchema,
        v.object({ type: v.literal('conversation.response.error') }),
      ]),
      v.intersect([
        ToolExecutionStartedEventSchema,
        v.object({ type: v.literal('tool.execution.started') }),
      ]),
      v.intersect([
        ToolExecutionDeltaEventSchema,
        v.object({ type: v.literal('tool.execution.delta') }),
      ]),
      v.intersect([
        ToolExecutionDoneEventSchema,
        v.object({ type: v.literal('tool.execution.done') }),
      ]),
      v.intersect([
        MessageOutputEventSchema,
        v.object({ type: v.literal('message.output.delta') }),
      ]),
      v.intersect([FunctionCallEventSchema, v.object({ type: v.literal('function.call.delta') })]),
      v.intersect([
        AgentHandoffStartedEventSchema,
        v.object({ type: v.literal('agent.handoff.started') }),
      ]),
      v.intersect([
        AgentHandoffDoneEventSchema,
        v.object({ type: v.literal('agent.handoff.done') }),
      ]),
    ]),
  }),
  v.metadata({ ref: 'ConversationEvents' }),
)

export type ConversationEvents = v.InferOutput<typeof ConversationEventsSchema>

export const ConversationStreamRequestSchema = v.pipe(
  v.intersect([
    ConversationRequestBaseSchema,
    v.object({ stream: v.optional(v.literal(true), true) }),
  ]),
  v.metadata({ ref: 'ConversationStreamRequest' }),
)

export type ConversationStreamRequest = v.InferOutput<typeof ConversationStreamRequestSchema>

export const ConversationAppendStreamRequestSchema = v.pipe(
  v.intersect([
    AppendConversationRequestSchema,
    v.object({ stream: v.optional(v.literal(true), true) }),
  ]),
  v.metadata({ ref: 'ConversationAppendStreamRequest' }),
)

export type ConversationAppendStreamRequest = v.InferOutput<
  typeof ConversationAppendStreamRequestSchema
>

export const ConversationRestartStreamRequestSchema = v.pipe(
  v.intersect([
    RestartConversationRequestSchema,
    v.object({ stream: v.optional(v.literal(true), true) }),
  ]),
  v.metadata({ ref: 'ConversationRestartStreamRequest' }),
)

export type ConversationRestartStreamRequest = v.InferOutput<
  typeof ConversationRestartStreamRequestSchema
>

export const FilePurposeSchema = v.pipe(
  v.picklist(['fine-tune', 'batch', 'ocr', 'agentic_safety']),
  v.metadata({ ref: 'FilePurpose' }),
)

export type FilePurpose = v.InferOutput<typeof FilePurposeSchema>

export const FileVisibilitySchema = v.pipe(
  v.picklist(['workspace', 'user']),
  v.metadata({ ref: 'FileVisibility' }),
)

export type FileVisibility = v.InferOutput<typeof FileVisibilitySchema>

export const SampleTypeSchema = v.pipe(
  v.picklist(['pretrain', 'instruct', 'batch_request', 'batch_result', 'batch_error']),
  v.metadata({ ref: 'SampleType' }),
)

export type SampleType = v.InferOutput<typeof SampleTypeSchema>

export const SourceSchema = v.pipe(
  v.picklist(['upload', 'repository', 'mistral']),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const FileSchemaSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier of the file.'),
      v.metadata({ examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'] }),
    ),
    object: v.pipe(
      v.string(),
      v.description('The object type, which is always "file".'),
      v.metadata({ examples: ['file'] }),
    ),
    bytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The size of the file, in bytes.'),
      v.metadata({ examples: [13000] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The UNIX timestamp (in seconds) of the event.'),
      v.metadata({ examples: [1716963433] }),
    ),
    filename: v.pipe(
      v.string(),
      v.description('The name of the uploaded file.'),
      v.metadata({ examples: ['files_upload.jsonl'] }),
    ),
    purpose: v.pipe(
      FilePurposeSchema,
      v.description(
        'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
      ),
      v.metadata({ examples: ['fine-tune', 'ocr', 'batch', 'audio'] }),
    ),
    sample_type: SampleTypeSchema,
    num_lines: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    mimetype: v.optional(v.union([v.string(), v.null()])),
    source: SourceSchema,
    signature: v.optional(v.union([v.string(), v.null()])),
    expires_at: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    visibility: v.optional(v.union([FileVisibilitySchema, v.null()])),
  }),
  v.metadata({ ref: 'FileSchema' }),
)

export type FileSchema = v.InferOutput<typeof FileSchemaSchema>

export const FTClassifierLossFunctionSchema = v.pipe(
  v.picklist(['single_class', 'multi_class']),
  v.metadata({ ref: 'FTClassifierLossFunction' }),
)

export type FTClassifierLossFunction = v.InferOutput<typeof FTClassifierLossFunctionSchema>

export const BatchJobStatusSchema = v.pipe(
  v.picklist([
    'QUEUED',
    'RUNNING',
    'SUCCESS',
    'FAILED',
    'TIMEOUT_EXCEEDED',
    'CANCELLATION_REQUESTED',
    'CANCELLED',
  ]),
  v.metadata({ ref: 'BatchJobStatus' }),
)

export type BatchJobStatus = v.InferOutput<typeof BatchJobStatusSchema>

export const BatchErrorSchema = v.pipe(
  v.object({ message: v.string(), count: v.optional(v.pipe(v.number(), v.integer()), 1) }),
  v.metadata({ ref: 'BatchError' }),
)

export type BatchError = v.InferOutput<typeof BatchErrorSchema>

export const ApiEndpointSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ApiEndpoint' }),
)

export type ApiEndpoint = v.InferOutput<typeof ApiEndpointSchema>

export const BatchRequestSchema = v.pipe(
  v.object({ custom_id: v.optional(v.union([v.string(), v.null()])), body: v.any() }),
  v.metadata({ ref: 'BatchRequest' }),
)

export type BatchRequest = v.InferOutput<typeof BatchRequestSchema>

export const FileChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('file'), 'file'),
    file_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({ ref: 'FileChunk' }),
)

export type FileChunk = v.InferOutput<typeof FileChunkSchema>

export const AudioChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('input_audio'), 'input_audio'),
    input_audio: v.union([v.string(), v.string()]),
  }),
  v.metadata({ ref: 'AudioChunk' }),
)

export type AudioChunk = v.InferOutput<typeof AudioChunkSchema>

export const ResourceChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('resource'), 'resource'),
    uri: v.string(),
    content: v.union([
      v.intersect([TextChunkSchema, v.object({ type: v.literal('text') })]),
      v.intersect([ImageURLChunkSchema, v.object({ type: v.literal('image_url') })]),
    ]),
  }),
  v.metadata({ ref: 'ResourceChunk' }),
)

export type ResourceChunk = v.InferOutput<typeof ResourceChunkSchema>

export const ResourceLinkChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('resource_link'), 'resource_link'),
    uri: v.string(),
    metadata: v.optional(
      v.union([
        v.record(
          v.string(),
          v.union([v.string(), v.pipe(v.number(), v.integer()), v.number(), v.boolean()]),
        ),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'ResourceLinkChunk' }),
)

export type ResourceLinkChunk = v.InferOutput<typeof ResourceLinkChunkSchema>

export const ContentChunkSchema = v.pipe(
  v.union([
    v.intersect([TextChunkSchema, v.object({ type: v.literal('text') })]),
    v.intersect([ImageURLChunkSchema, v.object({ type: v.literal('image_url') })]),
    v.intersect([DocumentURLChunkSchema, v.object({ type: v.literal('document_url') })]),
    v.intersect([ReferenceChunkSchema, v.object({ type: v.literal('reference') })]),
    v.intersect([FileChunkSchema, v.object({ type: v.literal('file') })]),
    v.intersect([ThinkChunkSchema, v.object({ type: v.literal('thinking') })]),
    v.intersect([AudioChunkSchema, v.object({ type: v.literal('input_audio') })]),
    v.intersect([ResourceChunkSchema, v.object({ type: v.literal('resource') })]),
    v.intersect([ResourceLinkChunkSchema, v.object({ type: v.literal('resource_link') })]),
  ]),
  v.metadata({ ref: 'ContentChunk' }),
)

export type ContentChunk = v.InferOutput<typeof ContentChunkSchema>

export const ToolTypesSchema = v.pipe(v.literal('function'), v.metadata({ ref: 'ToolTypes' }))

export type ToolTypes = v.InferOutput<typeof ToolTypesSchema>

export const FunctionCallSchema = v.pipe(
  v.strictObject({ name: v.string(), arguments: v.union([v.any(), v.string()]) }),
  v.metadata({ ref: 'FunctionCall' }),
)

export type FunctionCall = v.InferOutput<typeof FunctionCallSchema>

export const ToolCallSchema = v.pipe(
  v.strictObject({
    type: v.optional(ToolTypesSchema, 'function'),
    function: FunctionCallSchema,
    index: v.optional(v.pipe(v.number(), v.integer()), 0),
    id: v.optional(v.string()),
  }),
  v.metadata({ ref: 'ToolCall' }),
)

export type ToolCall = v.InferOutput<typeof ToolCallSchema>

export const AssistantMessageSchema = v.pipe(
  v.strictObject({
    role: v.optional(v.literal('assistant'), 'assistant'),
    content: v.optional(v.union([v.string(), v.null(), v.array(ContentChunkSchema)])),
    tool_calls: v.optional(v.union([v.array(ToolCallSchema), v.null()])),
    prefix: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Set this to `true` when adding an assistant message as prefix to condition the model response. The role of the prefix message is to force the model to start its answer by the content of the message.',
      ),
    ),
  }),
  v.metadata({ ref: 'AssistantMessage' }),
)

export type AssistantMessage = v.InferOutput<typeof AssistantMessageSchema>

export const SystemMessageContentChunksSchema = v.pipe(
  v.union([
    v.intersect([TextChunkSchema, v.object({ type: v.literal('text') })]),
    v.intersect([ThinkChunkSchema, v.object({ type: v.literal('thinking') })]),
  ]),
  v.metadata({ ref: 'SystemMessageContentChunks' }),
)

export type SystemMessageContentChunks = v.InferOutput<typeof SystemMessageContentChunksSchema>

export const SystemMessageSchema = v.pipe(
  v.strictObject({
    role: v.optional(v.literal('system'), 'system'),
    content: v.union([v.string(), v.array(SystemMessageContentChunksSchema)]),
  }),
  v.metadata({ ref: 'SystemMessage' }),
)

export type SystemMessage = v.InferOutput<typeof SystemMessageSchema>

export const UserMessageSchema = v.pipe(
  v.strictObject({
    role: v.optional(v.literal('user'), 'user'),
    content: v.union([v.string(), v.null(), v.array(ContentChunkSchema)]),
  }),
  v.metadata({ ref: 'UserMessage' }),
)

export type UserMessage = v.InferOutput<typeof UserMessageSchema>

export const ToolMessageSchema = v.pipe(
  v.strictObject({
    role: v.optional(v.literal('tool'), 'tool'),
    content: v.union([v.string(), v.null(), v.array(ContentChunkSchema)]),
    tool_call_id: v.optional(v.union([v.string(), v.null()])),
    name: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'ToolMessage' }),
)

export type ToolMessage = v.InferOutput<typeof ToolMessageSchema>

export const ToolSchema = v.pipe(
  v.strictObject({ type: v.optional(ToolTypesSchema, 'function'), function: FunctionSchema }),
  v.metadata({ ref: 'Tool' }),
)

export type Tool = v.InferOutput<typeof ToolSchema>

export const FunctionNameSchema = v.pipe(
  v.pipe(
    v.strictObject({ name: v.string() }),
    v.description('this restriction of `Function` is used to select a specific function to call'),
  ),
  v.metadata({ ref: 'FunctionName' }),
)

export type FunctionName = v.InferOutput<typeof FunctionNameSchema>

export const NamedToolChoiceSchema = v.pipe(
  v.strictObject({ type: v.optional(ToolTypesSchema, 'function'), function: FunctionNameSchema }),
  v.metadata({ ref: 'NamedToolChoice' }),
)

export type NamedToolChoice = v.InferOutput<typeof NamedToolChoiceSchema>

export const MistralPromptModeSchema = v.pipe(
  v.pipe(
    v.literal('reasoning'),
    v.description(
      'Available options to the prompt_mode argument on the chat completion endpoint.\nValues represent high-level intent. Assignment to actual SPs is handled internally.\nSystem prompt may include knowledge cutoff date, model capabilities, tone to use, safety guidelines, etc.',
    ),
  ),
  v.metadata({ ref: 'MistralPromptMode' }),
)

export type MistralPromptMode = v.InferOutput<typeof MistralPromptModeSchema>

export const RequestedServiceTierSchema = v.pipe(
  v.picklist(['auto', 'priority', 'fast', 'standard_only']),
  v.metadata({ ref: 'RequestedServiceTier' }),
)

export type RequestedServiceTier = v.InferOutput<typeof RequestedServiceTierSchema>

export const ChatCompletionRequestSchema = v.pipe(
  v.strictObject({
    model: v.pipe(
      v.string(),
      v.description(
        'ID of the model to use. You can use the [List Available Models](/api/#tag/models/operation/list_models_v1_models_get) API to see all of your available models, or see our [Model overview](/models) for model descriptions.',
      ),
      v.metadata({ examples: ['mistral-large-latest'] }),
    ),
    temperature: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1.5)), v.null()]),
        v.description(
          'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
        ),
      ),
    ),
    top_p: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
        v.description(
          'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
        ),
      ),
    ),
    max_tokens: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
        v.description(
          "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
        ),
      ),
    ),
    stream: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
      ),
    ),
    stop: v.optional(
      v.pipe(
        v.union([v.string(), v.array(v.string()), v.null()]),
        v.description(
          'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
        ),
      ),
    ),
    random_seed: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          v.null(),
        ]),
        v.description(
          'The seed to use for random sampling. If set, different calls will generate deterministic results.',
        ),
      ),
    ),
    metadata: v.optional(v.union([v.any(), v.null()])),
    messages: v.pipe(
      v.array(
        v.union([
          v.intersect([SystemMessageSchema, v.object({ role: v.literal('system') })]),
          v.intersect([UserMessageSchema, v.object({ role: v.literal('user') })]),
          v.intersect([AssistantMessageSchema, v.object({ role: v.literal('assistant') })]),
          v.intersect([ToolMessageSchema, v.object({ role: v.literal('tool') })]),
        ]),
      ),
      v.description(
        'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
      ),
      v.metadata({
        examples: [
          [
            {
              role: 'user',
              content: 'Who is the best French painter? Answer in one short sentence.',
            },
          ],
        ],
      }),
    ),
    response_format: v.optional(ResponseFormatSchema),
    tools: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.union([
              v.intersect([ToolSchema, v.object({ type: v.literal('function') })]),
              v.intersect([
                ImageGenerationToolSchema,
                v.object({ type: v.literal('image_generation') }),
              ]),
              v.intersect([
                DocumentLibraryToolSchema,
                v.object({ type: v.literal('document_library') }),
              ]),
              v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
            ]),
          ),
          v.null(),
        ]),
        v.description(
          'A list of tools the model may call. Use this to provide a list of functions the model may generate JSON inputs for.',
        ),
      ),
    ),
    tool_choice: v.pipe(
      v.optional(v.union([ToolChoiceEnumSchema, NamedToolChoiceSchema]), 'auto'),
      v.description(
        'Controls which (if any) tool is called by the model. `none` means the model will not call any tool and instead generates a message. `auto` means the model can pick between generating a message or calling one or more tools. `any` or `required` means the model must call one or more tools. Specifying a particular tool via `{"type": "function", "function": {"name": "my_function"}}` forces the model to call that tool.',
      ),
    ),
    presence_penalty: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
        v.description(
          'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
        ),
      ),
    ),
    frequency_penalty: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
        v.description(
          'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
        ),
      ),
    ),
    min_tokens: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
    repetition_penalty: v.optional(
      v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), v.null()]),
    ),
    top_k: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(-1)), v.null()])),
    logprobs: v.optional(v.union([v.boolean(), v.null()])),
    top_logprobs: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    prompt_logprobs: v.optional(v.union([v.boolean(), v.null()])),
    top_prompt_logprobs: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    n: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()]),
        v.description(
          'Number of completions to return for each request, input tokens are only billed once.',
        ),
      ),
    ),
    prediction: v.optional(
      v.pipe(
        PredictionSchema,
        v.description(
          'Deprecated: the API accepts this field but ignores it, and it will be removed in a future major version.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    parallel_tool_calls: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether to enable parallel function calling during tool use, when enabled the model can call multiple tools in parallel.',
      ),
    ),
    reasoning_effort: v.optional(v.union([ReasoningEffortSchema, v.null()])),
    prompt_mode: v.optional(
      v.pipe(
        v.union([MistralPromptModeSchema, v.null()]),
        v.description(
          'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
        ),
      ),
    ),
    guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
    prompt_cache_key: v.optional(v.union([v.string(), v.null()])),
    service_tier: v.optional(
      v.pipe(
        v.union([RequestedServiceTierSchema, v.null()]),
        v.description(
          'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
        ),
      ),
    ),
    safe_prompt: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to inject a safety prompt before all conversations.'),
    ),
  }),
  v.metadata({ ref: 'ChatCompletionRequest' }),
)

export type ChatCompletionRequest = v.InferOutput<typeof ChatCompletionRequestSchema>

export const ChatModerationRequestSchema = v.pipe(
  v.strictObject({
    input: v.pipe(
      v.union([
        v.array(
          v.union([
            v.intersect([SystemMessageSchema, v.object({ role: v.literal('system') })]),
            v.intersect([UserMessageSchema, v.object({ role: v.literal('user') })]),
            v.intersect([AssistantMessageSchema, v.object({ role: v.literal('assistant') })]),
            v.intersect([ToolMessageSchema, v.object({ role: v.literal('tool') })]),
          ]),
        ),
        v.array(
          v.array(
            v.union([
              v.intersect([SystemMessageSchema, v.object({ role: v.literal('system') })]),
              v.intersect([UserMessageSchema, v.object({ role: v.literal('user') })]),
              v.intersect([AssistantMessageSchema, v.object({ role: v.literal('assistant') })]),
              v.intersect([ToolMessageSchema, v.object({ role: v.literal('tool') })]),
            ]),
          ),
        ),
      ]),
      v.description('Chat to classify.'),
    ),
    model: v.string(),
  }),
  v.metadata({ ref: 'ChatModerationRequest' }),
)

export type ChatModerationRequest = v.InferOutput<typeof ChatModerationRequestSchema>

export const ClassificationRequestSchema = v.pipe(
  v.strictObject({
    model: v.pipe(
      v.string(),
      v.description('ID of the model to use.'),
      v.metadata({ examples: ['mistral-moderation-latest'] }),
    ),
    metadata: v.optional(v.union([v.any(), v.null()])),
    input: v.pipe(v.union([v.string(), v.array(v.string())]), v.description('Text to classify.')),
  }),
  v.metadata({ ref: 'ClassificationRequest' }),
)

export type ClassificationRequest = v.InferOutput<typeof ClassificationRequestSchema>

export const EmbeddingDtypeSchema = v.pipe(
  v.picklist(['float', 'int8', 'uint8', 'binary', 'ubinary']),
  v.metadata({ ref: 'EmbeddingDtype' }),
)

export type EmbeddingDtype = v.InferOutput<typeof EmbeddingDtypeSchema>

export const EncodingFormatSchema = v.pipe(
  v.picklist(['float', 'base64']),
  v.metadata({ ref: 'EncodingFormat' }),
)

export type EncodingFormat = v.InferOutput<typeof EncodingFormatSchema>

export const EmbeddingInputSchema = v.pipe(
  v.union([v.string(), ImageURLChunkSchema, AudioChunkSchema]),
  v.metadata({ ref: 'EmbeddingInput' }),
)

export type EmbeddingInput = v.InferOutput<typeof EmbeddingInputSchema>

export const EmbeddingRequestSchema = v.pipe(
  v.strictObject({
    model: v.pipe(
      v.string(),
      v.description('ID of the model to use.'),
      v.metadata({ examples: ['mistral-embed'] }),
    ),
    metadata: v.optional(v.union([v.any(), v.null()])),
    output_dimension: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()]),
        v.description(
          'The dimension of the output embeddings when feature available. If not provided, a default output dimension will be used.',
        ),
      ),
    ),
    output_dtype: v.pipe(
      v.optional(EmbeddingDtypeSchema, 'float'),
      v.description(
        'The data type of the output embeddings when feature available. If not provided, a default output data type will be used.',
      ),
    ),
    encoding_format: v.pipe(
      v.optional(EncodingFormatSchema, 'float'),
      v.description('The format of embeddings in the response.'),
    ),
    input: v.pipe(
      v.union([
        v.string(),
        ImageURLChunkSchema,
        AudioChunkSchema,
        v.array(v.string()),
        v.pipe(v.array(EmbeddingInputSchema), v.minLength(1)),
      ]),
      v.description('Text to embed.'),
      v.metadata({ examples: [['Embed this sentence.', 'As well as this one.']] }),
    ),
  }),
  v.metadata({ ref: 'EmbeddingRequest' }),
)

export type EmbeddingRequest = v.InferOutput<typeof EmbeddingRequestSchema>

export const FIMCompletionRequestSchema = v.pipe(
  v.strictObject({
    model: v.pipe(
      v.optional(v.string(), 'codestral-2404'),
      v.description('ID of the model with FIM to use.'),
      v.metadata({ examples: ['codestral-latest'] }),
    ),
    temperature: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1.5)), v.null()]),
        v.description(
          'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
        ),
      ),
    ),
    top_p: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
        v.description(
          'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
        ),
      ),
    ),
    max_tokens: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
        v.description(
          "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
        ),
      ),
    ),
    stream: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
      ),
    ),
    stop: v.optional(
      v.pipe(
        v.union([v.string(), v.array(v.string()), v.null()]),
        v.description(
          'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
        ),
      ),
    ),
    random_seed: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          v.null(),
        ]),
        v.description(
          'The seed to use for random sampling. If set, different calls will generate deterministic results.',
        ),
      ),
    ),
    metadata: v.optional(v.union([v.any(), v.null()])),
    prompt: v.pipe(
      v.string(),
      v.description('The text/code to complete.'),
      v.metadata({ examples: ['def'] }),
    ),
    suffix: v.pipe(
      v.optional(v.union([v.string(), v.null()]), ''),
      v.description(
        'Optional text/code that adds more context for the model. When given a `prompt` and a `suffix` the model will fill what is between them. When `suffix` is not provided, the model will simply execute completion starting with `prompt`.',
      ),
      v.metadata({ examples: ['return a+b'] }),
    ),
    min_tokens: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
        v.description('The minimum number of tokens to generate in the completion.'),
      ),
    ),
    prompt_cache_key: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'FIMCompletionRequest' }),
)

export type FIMCompletionRequest = v.InferOutput<typeof FIMCompletionRequestSchema>

export const ModerationRequestSchema = v.pipe(
  v.strictObject({
    model: v.pipe(
      v.string(),
      v.description('ID of the model to use.'),
      v.metadata({ examples: ['mistral-moderation-latest'] }),
    ),
    metadata: v.optional(v.union([v.any(), v.null()])),
    queries: v.optional(
      v.pipe(
        v.union([v.record(v.string(), v.string()), v.null()]),
        v.description('Named moderation queries to evaluate.'),
      ),
    ),
    input: v.pipe(v.union([v.string(), v.array(v.string())]), v.description('Text to moderate.')),
  }),
  v.metadata({ ref: 'ModerationRequest' }),
)

export type ModerationRequest = v.InferOutput<typeof ModerationRequestSchema>

export const OCRBlockConfidenceScoresSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        average_content_confidence_score: v.pipe(
          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
          v.description(
            "Average confidence over the block's content (caption) tokens. None when the block has no textual content (e.g. image-only entry).",
          ),
        ),
        minimum_content_confidence_score: v.pipe(
          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
          v.description(
            'Minimum per-word content confidence in the block. None when the block has no textual content.',
          ),
        ),
        block_type_confidence_score: v.pipe(
          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
          v.description(
            "Confidence in the block type (e.g. 'text', 'title', 'table'). None when the entry had no block type or the block type span could not be located.",
          ),
        ),
      }),
    ),
    v.description(
      "Per-block confidence scores, computed per-word from model logprobs.\n\nAll fields ``None`` when the block couldn't be scored.\nIndividual fields ``None`` when that signal is absent — e.g. an image-only block has\nno caption, so content scores are ``None``.",
    ),
  ),
  v.metadata({ ref: 'OCRBlockConfidenceScores' }),
)

export type OCRBlockConfidenceScores = v.InferOutput<typeof OCRBlockConfidenceScoresSchema>

export const OCRAsideTextBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('aside_text'), 'aside_text'),
  }),
  v.metadata({ ref: 'OCRAsideTextBlock' }),
)

export type OCRAsideTextBlock = v.InferOutput<typeof OCRAsideTextBlockSchema>

export const OCRCaptionBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('caption'), 'caption'),
  }),
  v.metadata({ ref: 'OCRCaptionBlock' }),
)

export type OCRCaptionBlock = v.InferOutput<typeof OCRCaptionBlockSchema>

export const OCRCodeBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('code'), 'code'),
  }),
  v.metadata({ ref: 'OCRCodeBlock' }),
)

export type OCRCodeBlock = v.InferOutput<typeof OCRCodeBlockSchema>

export const OCRConfidenceScoreSchema = v.pipe(
  v.pipe(
    v.object({
      text: v.pipe(v.string(), v.description('The word or text segment')),
      confidence: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
        v.description('Confidence score (0-1)'),
      ),
      start_index: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Start index of the text in the page markdown string'),
      ),
    }),
    v.description('Confidence score for a token or word in OCR output.'),
  ),
  v.metadata({ ref: 'OCRConfidenceScore' }),
)

export type OCRConfidenceScore = v.InferOutput<typeof OCRConfidenceScoreSchema>

export const OCREquationBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('equation'), 'equation'),
  }),
  v.metadata({ ref: 'OCREquationBlock' }),
)

export type OCREquationBlock = v.InferOutput<typeof OCREquationBlockSchema>

export const OCRFooterBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('footer'), 'footer'),
  }),
  v.metadata({ ref: 'OCRFooterBlock' }),
)

export type OCRFooterBlock = v.InferOutput<typeof OCRFooterBlockSchema>

export const OCRHeaderBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('header'), 'header'),
  }),
  v.metadata({ ref: 'OCRHeaderBlock' }),
)

export type OCRHeaderBlock = v.InferOutput<typeof OCRHeaderBlockSchema>

export const OCRImageBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('image'), 'image'),
    image_id: v.pipe(
      v.string(),
      v.description('References the corresponding entry in OCRPageObject.images'),
    ),
  }),
  v.metadata({ ref: 'OCRImageBlock' }),
)

export type OCRImageBlock = v.InferOutput<typeof OCRImageBlockSchema>

export const OCRImageObjectSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Image ID for extracted image in a page')),
    top_left_x: v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      v.description('X coordinate of top-left corner of the extracted image'),
    ),
    top_left_y: v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      v.description('Y coordinate of top-left corner of the extracted image'),
    ),
    bottom_right_x: v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      v.description('X coordinate of bottom-right corner of the extracted image'),
    ),
    bottom_right_y: v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      v.description('Y coordinate of bottom-right corner of the extracted image'),
    ),
    image_base64: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Base64 string of the extracted image'),
      ),
    ),
    image_annotation: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Annotation of the extracted image in json str'),
      ),
    ),
  }),
  v.metadata({ ref: 'OCRImageObject' }),
)

export type OCRImageObject = v.InferOutput<typeof OCRImageObjectSchema>

export const OCRListBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('list'), 'list'),
  }),
  v.metadata({ ref: 'OCRListBlock' }),
)

export type OCRListBlock = v.InferOutput<typeof OCRListBlockSchema>

export const OCRPageConfidenceScoresSchema = v.pipe(
  v.pipe(
    v.object({
      word_confidence_scores: v.optional(
        v.pipe(
          v.array(OCRConfidenceScoreSchema),
          v.description("Word-level confidence scores (populated only for 'word' granularity)"),
        ),
      ),
      average_page_confidence_score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
        v.description('Average confidence score for the page'),
      ),
      minimum_page_confidence_score: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
        v.description('Minimum confidence score for the page'),
      ),
    }),
    v.description(
      "Confidence scores for an OCR page at various granularities.\n\nNote on page-level stats:\n- For 'page' and 'block' granularity: average/minimum are computed from per-token\n  exp(logprob). Neither ``word_confidence_scores`` nor ``token_scores`` is populated.\n  Per-block scores are attached to response blocks separately for 'block' granularity.\n- For 'word' granularity: average/minimum are computed from per-word confidence, where\n  each word's confidence is exp(mean(token_logprobs)) — a geometric mean over the\n  word's subword tokens. ``word_confidence_scores`` is populated.\n- For 'token' granularity (internal): average/minimum are computed from\n  ``token_scores``; ``token_scores`` is populated.",
    ),
  ),
  v.metadata({ ref: 'OCRPageConfidenceScores' }),
)

export type OCRPageConfidenceScores = v.InferOutput<typeof OCRPageConfidenceScoresSchema>

export const OCRPageDimensionsSchema = v.pipe(
  v.object({
    dpi: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Dots per inch of the page-image'),
    ),
    height: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Height of the image in pixels'),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Width of the image in pixels'),
    ),
  }),
  v.metadata({ ref: 'OCRPageDimensions' }),
)

export type OCRPageDimensions = v.InferOutput<typeof OCRPageDimensionsSchema>

export const OCRTableObjectSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Table ID for extracted table in a page')),
    content: v.pipe(v.string(), v.description('Content of the table in the given format')),
    format: v.pipe(v.picklist(['markdown', 'html']), v.description('Format of the table')),
    word_confidence_scores: v.optional(
      v.pipe(
        v.union([v.array(OCRConfidenceScoreSchema), v.null()]),
        v.description(
          "Per-word confidence scores for the table content. Returned when confidence_scores_granularity is set to 'word'.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'OCRTableObject' }),
)

export type OCRTableObject = v.InferOutput<typeof OCRTableObjectSchema>

export const OCRTextBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('text'), 'text'),
  }),
  v.metadata({ ref: 'OCRTextBlock' }),
)

export type OCRTextBlock = v.InferOutput<typeof OCRTextBlockSchema>

export const OCRTableBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('table'), 'table'),
    table_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'References the corresponding entry in OCRPageObject.tables, when tables are extracted',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'OCRTableBlock' }),
)

export type OCRTableBlock = v.InferOutput<typeof OCRTableBlockSchema>

export const OCRTitleBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('title'), 'title'),
  }),
  v.metadata({ ref: 'OCRTitleBlock' }),
)

export type OCRTitleBlock = v.InferOutput<typeof OCRTitleBlockSchema>

export const OCRReferencesBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('references'), 'references'),
  }),
  v.metadata({ ref: 'OCRReferencesBlock' }),
)

export type OCRReferencesBlock = v.InferOutput<typeof OCRReferencesBlockSchema>

export const OCRSignatureBlockSchema = v.pipe(
  v.pipe(
    v.object({
      top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
      top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
      bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
      bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
      content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
      confidence_scores: v.optional(
        v.pipe(
          v.union([OCRBlockConfidenceScoresSchema, v.null()]),
          v.description(
            "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
          ),
        ),
      ),
      type: v.optional(v.literal('signature'), 'signature'),
    }),
    v.description(
      'Signature region. ``content`` is the transcribed name when legible, else ``""``.',
    ),
  ),
  v.metadata({ ref: 'OCRSignatureBlock' }),
)

export type OCRSignatureBlock = v.InferOutput<typeof OCRSignatureBlockSchema>

export const OCRPageObjectSchema = v.pipe(
  v.object({
    index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The page index in a pdf document starting from 0'),
    ),
    markdown: v.pipe(v.string(), v.description('The markdown string response of the page')),
    images: v.pipe(
      v.array(OCRImageObjectSchema),
      v.description('List of all extracted images in the page'),
    ),
    tables: v.optional(
      v.pipe(
        v.array(OCRTableObjectSchema),
        v.description('List of all extracted tables in the page'),
      ),
    ),
    hyperlinks: v.optional(
      v.pipe(v.array(v.string()), v.description('List of all hyperlinks in the page')),
    ),
    header: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Header of the page')),
    ),
    footer: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Footer of the page')),
    ),
    dimensions: v.pipe(
      v.union([OCRPageDimensionsSchema, v.null()]),
      v.description("The dimensions of the PDF Page's screenshot image"),
    ),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRPageConfidenceScoresSchema, v.null()]),
        v.description(
          'Confidence scores for the OCR page (populated when confidence_scores_granularity is set)',
        ),
      ),
    ),
    blocks: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.union([
              v.intersect([OCRTextBlockSchema, v.object({ type: v.literal('text') })]),
              v.intersect([OCRListBlockSchema, v.object({ type: v.literal('list') })]),
              v.intersect([OCRImageBlockSchema, v.object({ type: v.literal('image') })]),
              v.intersect([OCRTableBlockSchema, v.object({ type: v.literal('table') })]),
              v.intersect([OCRTitleBlockSchema, v.object({ type: v.literal('title') })]),
              v.intersect([OCREquationBlockSchema, v.object({ type: v.literal('equation') })]),
              v.intersect([OCRCaptionBlockSchema, v.object({ type: v.literal('caption') })]),
              v.intersect([OCRCodeBlockSchema, v.object({ type: v.literal('code') })]),
              v.intersect([OCRReferencesBlockSchema, v.object({ type: v.literal('references') })]),
              v.intersect([OCRAsideTextBlockSchema, v.object({ type: v.literal('aside_text') })]),
              v.intersect([OCRHeaderBlockSchema, v.object({ type: v.literal('header') })]),
              v.intersect([OCRFooterBlockSchema, v.object({ type: v.literal('footer') })]),
              v.intersect([OCRSignatureBlockSchema, v.object({ type: v.literal('signature') })]),
            ]),
          ),
          v.null(),
        ]),
        v.description(
          'Paragraph-level bounding boxes for all content blocks in reading order (populated when include_blocks is True)',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'OCRPageObject' }),
)

export type OCRPageObject = v.InferOutput<typeof OCRPageObjectSchema>

export const OCRRequestSchema = v.pipe(
  v.strictObject({
    model: v.union([v.string(), v.null()]),
    document: v.pipe(
      v.union([FileChunkSchema, DocumentURLChunkSchema, ImageURLChunkSchema]),
      v.description('Document to run OCR on'),
    ),
    pages: v.optional(
      v.pipe(
        v.union([v.string(), v.array(v.pipe(v.number(), v.integer())), v.null()]),
        v.description(
          "Specific pages to process. Accepts a list of integers or a string of comma-separated numbers and ranges (e.g. '0,1,2' or '0-5' or '0,2-4'). Page numbers start from 0.",
        ),
      ),
    ),
    include_image_base64: v.optional(
      v.pipe(v.union([v.boolean(), v.null()]), v.description('Include image URLs in response')),
    ),
    image_limit: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Max images to extract'),
      ),
    ),
    image_min_size: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Minimum height and width of image to extract'),
      ),
    ),
    bbox_annotation_format: v.optional(
      v.pipe(
        v.union([ResponseFormatSchema, v.null()]),
        v.description(
          'Structured output class for extracting useful information from each extracted bounding box / image from document. Only json_schema is valid for this field',
        ),
      ),
    ),
    document_annotation_format: v.optional(
      v.pipe(
        v.union([ResponseFormatSchema, v.null()]),
        v.description(
          'Structured output class for extracting useful information from the entire document. Only json_schema is valid for this field',
        ),
      ),
    ),
    document_annotation_prompt: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Optional prompt to guide the model in extracting structured output from the entire document. A document_annotation_format must be provided.',
        ),
      ),
    ),
    table_format: v.optional(v.union([v.picklist(['markdown', 'html']), v.null()])),
    extract_header: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Extract the page header into the response's `header` field and remove it from the markdown content",
      ),
    ),
    extract_footer: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Extract the page footer into the response's `footer` field and remove it from the markdown content",
      ),
    ),
    include_blocks: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Return paragraph-level bounding boxes for all content blocks in the response'),
    ),
    confidence_scores_granularity: v.optional(
      v.pipe(
        v.union([v.picklist(['word', 'page', 'block']), v.null()]),
        v.description(
          "Granularity for confidence scores: 'page' (aggregate only), 'word' (per-word scores), or 'block' (per-block scores). Defaults to None (no confidence scores) to keep response payload small.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'OCRRequest' }),
)

export type OCRRequest = v.InferOutput<typeof OCRRequestSchema>

export const OCRUsageInfoSchema = v.pipe(
  v.object({
    pages_processed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of pages processed'),
    ),
    doc_size_bytes: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Document size in bytes'),
      ),
    ),
  }),
  v.metadata({ ref: 'OCRUsageInfo' }),
)

export type OCRUsageInfo = v.InferOutput<typeof OCRUsageInfoSchema>

export const OCRResponseSchema = v.pipe(
  v.object({
    pages: v.pipe(v.array(OCRPageObjectSchema), v.description('List of OCR info for pages.')),
    model: v.pipe(v.string(), v.description('The model used to generate the OCR.')),
    document_annotation: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Formatted response in the request_format if provided in json str'),
      ),
    ),
    usage_info: v.pipe(OCRUsageInfoSchema, v.description('Usage info for the OCR request.')),
  }),
  v.metadata({ ref: 'OCRResponse' }),
)

export type OCRResponse = v.InferOutput<typeof OCRResponseSchema>

export const PromptTokensDetailsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      cached_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
      audio_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
    }),
    v.description('Token usage details for the prompt.'),
  ),
  v.metadata({ ref: 'PromptTokensDetails' }),
)

export type PromptTokensDetails = v.InferOutput<typeof PromptTokensDetailsSchema>

export const TranscriptionSegmentChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('transcription_segment'), 'transcription_segment'),
    text: v.string(),
    start: v.union([v.number(), v.null()]),
    end: v.union([v.number(), v.null()]),
    score: v.optional(v.union([v.number(), v.null()])),
    speaker_id: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'TranscriptionSegmentChunk' }),
)

export type TranscriptionSegmentChunk = v.InferOutput<typeof TranscriptionSegmentChunkSchema>

export const UsageInfoSchema = v.pipe(
  v.strictObject({
    prompt_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
    completion_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
    total_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
    prompt_audio_seconds: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    prompt_tokens_details: v.optional(v.union([PromptTokensDetailsSchema, v.null()])),
    service_tier: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The service tier at which the request was processed: standard or priority.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UsageInfo' }),
)

export type UsageInfo = v.InferOutput<typeof UsageInfoSchema>

export const TranscriptionResponseSchema = v.pipe(
  v.strictObject({
    model: v.string(),
    text: v.string(),
    language: v.union([
      v.pipe(v.string(), v.regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)),
      v.null(),
    ]),
    segments: v.optional(v.array(TranscriptionSegmentChunkSchema)),
    usage: UsageInfoSchema,
  }),
  v.metadata({ ref: 'TranscriptionResponse' }),
)

export type TranscriptionResponse = v.InferOutput<typeof TranscriptionResponseSchema>

export const FileSchema = v.pipe(
  v.pipe(
    v.file(),
    v.description(
      'The File object (not file name) to be uploaded.\n To upload a file and specify a custom file name you should format your request as such:\n ```bash\n file=@path/to/your/file.jsonl;filename=custom_name.jsonl\n ```\n Otherwise, you can just keep the original file name:\n ```bash\n file=@path/to/your/file.jsonl\n ```',
    ),
  ),
  v.metadata({ ref: 'File' }),
)

export type File = v.InferOutput<typeof FileSchema>

export const TimestampGranularitySchema = v.pipe(
  v.picklist(['segment', 'word']),
  v.metadata({ ref: 'TimestampGranularity' }),
)

export type TimestampGranularity = v.InferOutput<typeof TimestampGranularitySchema>

export const AudioTranscriptionRequestSchema = v.pipe(
  v.object({
    model: v.pipe(
      v.string(),
      v.description('ID of the model to be used.'),
      v.metadata({ examples: ['voxtral-mini-latest', 'voxtral-mini-2507'] }),
    ),
    file: v.optional(v.union([FileSchema, v.null()]), null),
    file_url: v.pipe(
      v.optional(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
        null,
      ),
      v.description('Url of a file to be transcribed'),
    ),
    file_id: v.pipe(
      v.optional(v.union([v.string(), v.null()]), null),
      v.description('ID of a file uploaded to /v1/files'),
    ),
    language: v.pipe(
      v.optional(
        v.union([v.pipe(v.string(), v.regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)), v.null()]),
        null,
      ),
      v.description("Language of the audio, e.g. 'en'. Providing the language can boost accuracy."),
    ),
    temperature: v.optional(v.union([v.number(), v.null()]), null),
    stream: v.optional(v.literal(false), false),
    diarize: v.optional(v.boolean(), false),
    context_bias: v.optional(v.array(v.string()), []),
    speaker_references: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
        ),
      ),
    ),
    timestamp_granularities: v.optional(
      v.pipe(
        v.array(TimestampGranularitySchema),
        v.description('Granularities of timestamps to include in the response.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AudioTranscriptionRequest' }),
)

export type AudioTranscriptionRequest = v.InferOutput<typeof AudioTranscriptionRequestSchema>

export const AudioTranscriptionRequestStreamSchema = v.pipe(
  v.object({
    model: v.string(),
    file: v.optional(v.union([FileSchema, v.null()]), null),
    file_url: v.pipe(
      v.optional(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
        null,
      ),
      v.description('Url of a file to be transcribed'),
    ),
    file_id: v.pipe(
      v.optional(v.union([v.string(), v.null()]), null),
      v.description('ID of a file uploaded to /v1/files'),
    ),
    language: v.pipe(
      v.optional(
        v.union([v.pipe(v.string(), v.regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)), v.null()]),
        null,
      ),
      v.description("Language of the audio, e.g. 'en'. Providing the language can boost accuracy."),
    ),
    temperature: v.optional(v.union([v.number(), v.null()]), null),
    stream: v.optional(v.literal(true), true),
    diarize: v.optional(v.boolean(), false),
    context_bias: v.optional(v.array(v.string()), []),
    speaker_references: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
        ),
      ),
    ),
    timestamp_granularities: v.optional(
      v.pipe(
        v.array(TimestampGranularitySchema),
        v.description('Granularities of timestamps to include in the response.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AudioTranscriptionRequestStream' }),
)

export type AudioTranscriptionRequestStream = v.InferOutput<
  typeof AudioTranscriptionRequestStreamSchema
>

export const TranscriptionStreamLanguageSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('transcription.language'), 'transcription.language'),
    audio_language: v.pipe(v.string(), v.regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)),
  }),
  v.metadata({ ref: 'TranscriptionStreamLanguage' }),
)

export type TranscriptionStreamLanguage = v.InferOutput<typeof TranscriptionStreamLanguageSchema>

export const TranscriptionStreamSegmentDeltaSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('transcription.segment'), 'transcription.segment'),
    text: v.string(),
    start: v.union([v.number(), v.null()]),
    end: v.union([v.number(), v.null()]),
    speaker_id: v.optional(v.union([v.string(), v.null()]), null),
  }),
  v.metadata({ ref: 'TranscriptionStreamSegmentDelta' }),
)

export type TranscriptionStreamSegmentDelta = v.InferOutput<
  typeof TranscriptionStreamSegmentDeltaSchema
>

export const TranscriptionStreamTextDeltaSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('transcription.text.delta'), 'transcription.text.delta'),
    text: v.string(),
  }),
  v.metadata({ ref: 'TranscriptionStreamTextDelta' }),
)

export type TranscriptionStreamTextDelta = v.InferOutput<typeof TranscriptionStreamTextDeltaSchema>

export const TranscriptionStreamDoneSchema = v.pipe(
  v.strictObject({
    model: v.string(),
    text: v.string(),
    language: v.union([
      v.pipe(v.string(), v.regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)),
      v.null(),
    ]),
    segments: v.optional(v.array(TranscriptionSegmentChunkSchema)),
    usage: UsageInfoSchema,
    type: v.optional(v.literal('transcription.done'), 'transcription.done'),
  }),
  v.metadata({ ref: 'TranscriptionStreamDone' }),
)

export type TranscriptionStreamDone = v.InferOutput<typeof TranscriptionStreamDoneSchema>

export const TranscriptionStreamEventTypesSchema = v.pipe(
  v.picklist([
    'transcription.language',
    'transcription.segment',
    'transcription.text.delta',
    'transcription.done',
    'turn.start',
    'turn.eager_end',
    'turn.resume',
    'turn.end',
  ]),
  v.metadata({ ref: 'TranscriptionStreamEventTypes' }),
)

export type TranscriptionStreamEventTypes = v.InferOutput<
  typeof TranscriptionStreamEventTypesSchema
>

export const TurnDetectionStartEventSchema = v.pipe(
  v.strictObject({
    time_s: v.pipe(v.number(), v.minValue(0)),
    type: v.optional(v.literal('turn.start'), 'turn.start'),
  }),
  v.metadata({ ref: 'TurnDetectionStartEvent' }),
)

export type TurnDetectionStartEvent = v.InferOutput<typeof TurnDetectionStartEventSchema>

export const TurnDetectionEagerEndEventSchema = v.pipe(
  v.strictObject({
    time_s: v.pipe(v.number(), v.minValue(0)),
    type: v.optional(v.literal('turn.eager_end'), 'turn.eager_end'),
  }),
  v.metadata({ ref: 'TurnDetectionEagerEndEvent' }),
)

export type TurnDetectionEagerEndEvent = v.InferOutput<typeof TurnDetectionEagerEndEventSchema>

export const TurnDetectionResumeEventSchema = v.pipe(
  v.strictObject({
    time_s: v.pipe(v.number(), v.minValue(0)),
    type: v.optional(v.literal('turn.resume'), 'turn.resume'),
  }),
  v.metadata({ ref: 'TurnDetectionResumeEvent' }),
)

export type TurnDetectionResumeEvent = v.InferOutput<typeof TurnDetectionResumeEventSchema>

export const TurnDetectionEndReasonSchema = v.pipe(
  v.picklist(['threshold', 'timeout']),
  v.metadata({ ref: 'TurnDetectionEndReason' }),
)

export type TurnDetectionEndReason = v.InferOutput<typeof TurnDetectionEndReasonSchema>

export const TurnDetectionEndEventSchema = v.pipe(
  v.strictObject({
    time_s: v.pipe(v.number(), v.minValue(0)),
    type: v.optional(v.literal('turn.end'), 'turn.end'),
    end_reason: TurnDetectionEndReasonSchema,
  }),
  v.metadata({ ref: 'TurnDetectionEndEvent' }),
)

export type TurnDetectionEndEvent = v.InferOutput<typeof TurnDetectionEndEventSchema>

export const TranscriptionStreamEventsSchema = v.pipe(
  v.strictObject({
    event: TranscriptionStreamEventTypesSchema,
    data: v.union([
      v.intersect([
        TranscriptionStreamTextDeltaSchema,
        v.object({ type: v.literal('transcription.text.delta') }),
      ]),
      v.intersect([
        TranscriptionStreamLanguageSchema,
        v.object({ type: v.literal('transcription.language') }),
      ]),
      v.intersect([
        TranscriptionStreamSegmentDeltaSchema,
        v.object({ type: v.literal('transcription.segment') }),
      ]),
      v.intersect([
        TranscriptionStreamDoneSchema,
        v.object({ type: v.literal('transcription.done') }),
      ]),
      v.intersect([TurnDetectionStartEventSchema, v.object({ type: v.literal('turn.start') })]),
      v.intersect([
        TurnDetectionEagerEndEventSchema,
        v.object({ type: v.literal('turn.eager_end') }),
      ]),
      v.intersect([TurnDetectionResumeEventSchema, v.object({ type: v.literal('turn.resume') })]),
      v.intersect([TurnDetectionEndEventSchema, v.object({ type: v.literal('turn.end') })]),
    ]),
  }),
  v.metadata({ ref: 'TranscriptionStreamEvents' }),
)

export type TranscriptionStreamEvents = v.InferOutput<typeof TranscriptionStreamEventsSchema>

export const SpeechStreamAudioDeltaSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('speech.audio.delta'), 'speech.audio.delta'),
    audio_data: v.string(),
  }),
  v.metadata({ ref: 'SpeechStreamAudioDelta' }),
)

export type SpeechStreamAudioDelta = v.InferOutput<typeof SpeechStreamAudioDeltaSchema>

export const SpeechStreamDoneSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('speech.audio.done'), 'speech.audio.done'),
    usage: UsageInfoSchema,
  }),
  v.metadata({ ref: 'SpeechStreamDone' }),
)

export type SpeechStreamDone = v.InferOutput<typeof SpeechStreamDoneSchema>

export const InstructRequestSchema = v.pipe(
  v.strictObject({
    messages: v.array(
      v.union([
        v.intersect([SystemMessageSchema, v.object({ role: v.literal('system') })]),
        v.intersect([UserMessageSchema, v.object({ role: v.literal('user') })]),
        v.intersect([AssistantMessageSchema, v.object({ role: v.literal('assistant') })]),
        v.intersect([ToolMessageSchema, v.object({ role: v.literal('tool') })]),
      ]),
    ),
  }),
  v.metadata({ ref: 'InstructRequest' }),
)

export type InstructRequest = v.InferOutput<typeof InstructRequestSchema>

export const AgentsCompletionRequestSchema = v.pipe(
  v.strictObject({
    max_tokens: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
        v.description(
          "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
        ),
      ),
    ),
    stream: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
      ),
    ),
    stop: v.optional(
      v.pipe(
        v.union([v.string(), v.array(v.string()), v.null()]),
        v.description(
          'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
        ),
      ),
    ),
    random_seed: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          v.null(),
        ]),
        v.description(
          'The seed to use for random sampling. If set, different calls will generate deterministic results.',
        ),
      ),
    ),
    metadata: v.optional(v.union([v.any(), v.null()])),
    messages: v.pipe(
      v.array(
        v.union([
          v.intersect([SystemMessageSchema, v.object({ role: v.literal('system') })]),
          v.intersect([UserMessageSchema, v.object({ role: v.literal('user') })]),
          v.intersect([AssistantMessageSchema, v.object({ role: v.literal('assistant') })]),
          v.intersect([ToolMessageSchema, v.object({ role: v.literal('tool') })]),
        ]),
      ),
      v.description(
        'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
      ),
      v.metadata({
        examples: [
          [
            {
              role: 'user',
              content: 'Who is the best French painter? Answer in one short sentence.',
            },
          ],
        ],
      }),
    ),
    response_format: v.optional(ResponseFormatSchema),
    tools: v.optional(
      v.union([
        v.array(
          v.union([
            v.intersect([ToolSchema, v.object({ type: v.literal('function') })]),
            v.intersect([
              ImageGenerationToolSchema,
              v.object({ type: v.literal('image_generation') }),
            ]),
            v.intersect([
              DocumentLibraryToolSchema,
              v.object({ type: v.literal('document_library') }),
            ]),
            v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
          ]),
        ),
        v.null(),
      ]),
    ),
    tool_choice: v.optional(v.union([ToolChoiceEnumSchema, NamedToolChoiceSchema]), 'auto'),
    presence_penalty: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
        v.description(
          'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
        ),
      ),
    ),
    frequency_penalty: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
        v.description(
          'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
        ),
      ),
    ),
    min_tokens: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
    repetition_penalty: v.optional(
      v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), v.null()]),
    ),
    top_k: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(-1)), v.null()])),
    logprobs: v.optional(v.union([v.boolean(), v.null()])),
    top_logprobs: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    prompt_logprobs: v.optional(v.union([v.boolean(), v.null()])),
    top_prompt_logprobs: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    n: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()]),
        v.description(
          'Number of completions to return for each request, input tokens are only billed once.',
        ),
      ),
    ),
    prediction: v.optional(
      v.pipe(
        PredictionSchema,
        v.description(
          'Deprecated: the API accepts this field but ignores it, and it will be removed in a future major version.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    parallel_tool_calls: v.optional(v.boolean(), true),
    reasoning_effort: v.optional(v.union([ReasoningEffortSchema, v.null()])),
    prompt_mode: v.optional(
      v.pipe(
        v.union([MistralPromptModeSchema, v.null()]),
        v.description(
          'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
        ),
      ),
    ),
    guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
    prompt_cache_key: v.optional(v.union([v.string(), v.null()])),
    service_tier: v.optional(
      v.pipe(
        v.union([RequestedServiceTierSchema, v.null()]),
        v.description(
          'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
        ),
      ),
    ),
    agent_id: v.pipe(v.string(), v.description('The ID of the agent to use for this completion.')),
  }),
  v.metadata({ ref: 'AgentsCompletionRequest' }),
)

export type AgentsCompletionRequest = v.InferOutput<typeof AgentsCompletionRequestSchema>

export const ChatClassificationRequestInputsSchema = v.pipe(
  v.pipe(
    v.union([InstructRequestSchema, v.array(InstructRequestSchema)]),
    v.description('Chat to classify'),
  ),
  v.metadata({ ref: 'ChatClassificationRequestInputs' }),
)

export type ChatClassificationRequestInputs = v.InferOutput<
  typeof ChatClassificationRequestInputsSchema
>

export const ChatClassificationRequestSchema = v.pipe(
  v.strictObject({ model: v.string(), input: ChatClassificationRequestInputsSchema }),
  v.metadata({ ref: 'ChatClassificationRequest' }),
)

export type ChatClassificationRequest = v.InferOutput<typeof ChatClassificationRequestSchema>

export const ClassificationTargetResultSchema = v.pipe(
  v.object({ scores: v.record(v.string(), v.number()) }),
  v.metadata({ ref: 'ClassificationTargetResult' }),
)

export type ClassificationTargetResult = v.InferOutput<typeof ClassificationTargetResultSchema>

export const ClassificationResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['mod-e5cc70bb28c444948073e77776eb30ef'] })),
    model: v.string(),
    results: v.array(v.record(v.string(), ClassificationTargetResultSchema)),
  }),
  v.metadata({ ref: 'ClassificationResponse' }),
)

export type ClassificationResponse = v.InferOutput<typeof ClassificationResponseSchema>

export const ModerationObjectSchema = v.pipe(
  v.partial(
    v.object({
      categories: v.pipe(
        v.record(v.string(), v.boolean()),
        v.description('Moderation result thresholds'),
      ),
      category_scores: v.pipe(v.record(v.string(), v.number()), v.description('Moderation result')),
    }),
  ),
  v.metadata({ ref: 'ModerationObject' }),
)

export type ModerationObject = v.InferOutput<typeof ModerationObjectSchema>

export const ModerationResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['mod-e5cc70bb28c444948073e77776eb30ef'] })),
    model: v.string(),
    results: v.array(ModerationObjectSchema),
  }),
  v.metadata({ ref: 'ModerationResponse' }),
)

export type ModerationResponse = v.InferOutput<typeof ModerationResponseSchema>

export const DocumentTextContentSchema = v.pipe(
  v.object({ text: v.string() }),
  v.metadata({ ref: 'DocumentTextContent' }),
)

export type DocumentTextContent = v.InferOutput<typeof DocumentTextContentSchema>

export const PaginationInfoSchema = v.pipe(
  v.object({
    total_items: v.pipe(v.number(), v.integer()),
    total_pages: v.pipe(v.number(), v.integer()),
    current_page: v.pipe(v.number(), v.integer()),
    page_size: v.pipe(v.number(), v.integer()),
    has_more: v.boolean(),
  }),
  v.metadata({ ref: 'PaginationInfo' }),
)

export type PaginationInfo = v.InferOutput<typeof PaginationInfoSchema>

export const ProcessStatusSchema = v.pipe(
  v.picklist([
    'self_managed',
    'missing_content',
    'noop',
    'done',
    'todo',
    'in_progress',
    'error',
    'waiting_for_capacity',
  ]),
  v.metadata({ ref: 'ProcessStatus' }),
)

export type ProcessStatus = v.InferOutput<typeof ProcessStatusSchema>

export const ShareEnumSchema = v.pipe(
  v.picklist(['Viewer', 'Editor']),
  v.metadata({ ref: 'ShareEnum' }),
)

export type ShareEnum = v.InferOutput<typeof ShareEnumSchema>

export const EntityTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['User', 'Workspace']),
    v.description('The type of entity, used to share a library.'),
  ),
  v.metadata({ ref: 'EntityType' }),
)

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const SharingDeleteSchema = v.pipe(
  v.pipe(
    v.looseObject({
      org_id: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.null(),
          ]),
          v.metadata({ deprecated: true }),
        ),
      ),
      share_with_uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The id of the entity to stop sharing with, as returned by the list endpoint',
        ),
      ),
      share_with_type: EntityTypeSchema,
    }),
    v.check((input) => ['level'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'SharingDelete' }),
)

export type SharingDelete = v.InferOutput<typeof SharingDeleteSchema>

export const AggregationMetaSchema = v.pipe(
  v.object({
    from_timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to_timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    granularity_seconds: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  }),
  v.metadata({ ref: 'AggregationMeta' }),
)

export type AggregationMeta = v.InferOutput<typeof AggregationMetaSchema>

export const AggregationRowSchema = v.pipe(
  v.object({
    time_bucket: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    dimensions: v.optional(v.any()),
    metric_name: v.string(),
    metric_value: v.optional(
      v.union([
        v.number(),
        v.pipe(v.number(), v.integer()),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'AggregationRow' }),
)

export type AggregationRow = v.InferOutput<typeof AggregationRowSchema>

export const AggregationSchema = v.pipe(
  v.object({ data: v.array(AggregationRowSchema), meta: AggregationMetaSchema }),
  v.metadata({ ref: 'Aggregation' }),
)

export type Aggregation = v.InferOutput<typeof AggregationSchema>

export const AttributeHashSamplingSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('attribute_hash'), 'attribute_hash'),
    attribute: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    percentage: v.pipe(v.number(), v.gtValue(0), v.maxValue(100)),
  }),
  v.metadata({ ref: 'AttributeHashSampling' }),
)

export type AttributeHashSampling = v.InferOutput<typeof AttributeHashSamplingSchema>

export const BaseTaskStatusSchema = v.pipe(
  v.picklist([
    'RUNNING',
    'COMPLETED',
    'FAILED',
    'CANCELED',
    'TERMINATED',
    'CONTINUED_AS_NEW',
    'TIMED_OUT',
    'UNKNOWN',
  ]),
  v.metadata({ ref: 'BaseTaskStatus' }),
)

export type BaseTaskStatus = v.InferOutput<typeof BaseTaskStatusSchema>

export const ScalarStatisticValueSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('scalar'), 'scalar'),
      id: v.string(),
      value: v.optional(v.union([v.number(), v.null()])),
      sample_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    }),
    v.description(
      'A single scalar computed run-level statistic: its canonical id and numeric value.\n\n``value`` is ``None`` when the statistic is not evaluable (e.g. a ``sum`` or percentile over an\nempty numeric sample). A declared ``count`` is always evaluable and is ``0`` on an empty sample.\n\nThe ``type`` discriminator lets future result shapes (e.g. a categorical ``categories`` or a\n``distribution``) join a union without overloading this model; consumers dispatch on ``type``.',
    ),
  ),
  v.metadata({ ref: 'ScalarStatisticValue' }),
)

export type ScalarStatisticValue = v.InferOutput<typeof ScalarStatisticValueSchema>

export const ConfusionMatrixSchema = v.pipe(
  v.pipe(
    v.object({
      labels: v.array(v.string()),
      matrix: v.array(v.array(v.pipe(v.number(), v.integer()))),
    }),
    v.description(
      'A confusion matrix over ``(expected, predicted)`` label pairs.\n\n``matrix[i][j]`` is the number of samples whose expected label is ``labels[i]`` and predicted\nlabel is ``labels[j]``. It is the complete, aggregatable representation: precision/recall/f1 for\nany class derive from it, and matrices from several runs merge by element-wise sum.',
    ),
  ),
  v.metadata({ ref: 'ConfusionMatrix' }),
)

export type ConfusionMatrix = v.InferOutput<typeof ConfusionMatrixSchema>

export const CategoricalStatisticsSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('categorical'), 'categorical'),
    frequencies: v.record(v.string(), v.pipe(v.number(), v.integer())),
    mode: v.array(v.string()),
    count: v.pipe(v.number(), v.integer()),
    values: v.optional(v.union([v.array(ScalarStatisticValueSchema), v.null()])),
    excluded_count: v.optional(v.pipe(v.number(), v.integer()), 0),
    confusion_matrix: v.optional(v.union([ConfusionMatrixSchema, v.null()])),
    expected_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    task_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    scorer_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  }),
  v.metadata({ ref: 'CategoricalStatistics' }),
)

export type CategoricalStatistics = v.InferOutput<typeof CategoricalStatisticsSchema>

export const JsonValueSchema = v.pipe(v.any(), v.metadata({ ref: 'JsonValue' }))

export type JsonValue = v.InferOutput<typeof JsonValueSchema>

export const GoalSpecSchema = v.pipe(
  v.partial(
    v.object({
      operator: v.union([v.string(), v.null()]),
      value: v.union([JsonValueSchema, v.null()]),
      min: v.union([v.number(), v.null()]),
      max: v.union([v.number(), v.null()]),
      values: v.union([v.array(JsonValueSchema), v.null()]),
      metric: v.union([v.string(), v.null()]),
      min_coverage: v.union([v.number(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'GoalSpec' }),
)

export type GoalSpec = v.InferOutput<typeof GoalSpecSchema>

export const ClassificationStatisticSpecSchema = v.pipe(
  v.pipe(
    v.object({
      kind: v.picklist(['precision', 'recall', 'f1']),
      positive_label: v.optional(v.union([v.string(), v.null()])),
      average: v.optional(v.union([v.picklist(['macro', 'micro', 'weighted']), v.null()])),
      expected_key: v.optional(v.string(), 'expected'),
      labels: v.optional(v.union([v.array(v.string()), v.null()])),
      goal: v.optional(v.union([GoalSpecSchema, v.null()])),
    }),
    v.description(
      'A classification metric (``precision``/``recall``/``f1``) over ``(expected, predicted)`` pairs.\n\nThe predicted label is the score ``value``; the expected label is read from the score ``metadata``\nunder ``expected_key`` (default ``"expected"``). Provide **exactly one** of ``positive_label`` (a\nbinary metric scored against that one class) or ``average`` (a multi-class averaging scheme).\n\n``labels`` pins the class universe so filtered views keep a stable, comparable denominator.',
    ),
  ),
  v.metadata({ ref: 'ClassificationStatisticSpec' }),
)

export type ClassificationStatisticSpec = v.InferOutput<typeof ClassificationStatisticSpecSchema>

export const ContentSearchOperatorSchema = v.pipe(
  v.picklist(['contains', 'equals']),
  v.metadata({ ref: 'ContentSearchOperator' }),
)

export type ContentSearchOperator = v.InferOutput<typeof ContentSearchOperatorSchema>

export const ContentSearchFilterSchema = v.pipe(
  v.object({
    path: v.optional(v.union([v.string(), v.null()])),
    value: v.string(),
    operator: v.optional(ContentSearchOperatorSchema, 'contains'),
  }),
  v.metadata({ ref: 'ContentSearchFilter' }),
)

export type ContentSearchFilter = v.InferOutput<typeof ContentSearchFilterSchema>

export const FilterCombinatorSchema = v.pipe(
  v.picklist(['and', 'or']),
  v.metadata({ ref: 'FilterCombinator' }),
)

export type FilterCombinator = v.InferOutput<typeof FilterCombinatorSchema>

export const ContentSearchFilterGroupSchema = v.pipe(
  v.object({
    combinator: v.optional(FilterCombinatorSchema, 'and'),
    filters: v.optional(v.array(ContentSearchFilterSchema), []),
  }),
  v.metadata({ ref: 'ContentSearchFilterGroup' }),
)

export type ContentSearchFilterGroup = v.InferOutput<typeof ContentSearchFilterGroupSchema>

export const SourceKindSchema = v.pipe(
  v.picklist(['span', 'log', 'metric']),
  v.metadata({ ref: 'SourceKind' }),
)

export type SourceKind = v.InferOutput<typeof SourceKindSchema>

export const PipelineConfigSelectorSchema = v.pipe(
  v.object({ source_kind: SourceKindSchema, filter: v.optional(v.union([v.string(), v.null()])) }),
  v.metadata({ ref: 'PipelineConfigSelector' }),
)

export type PipelineConfigSelector = v.InferOutput<typeof PipelineConfigSelectorSchema>

export const ProbabilisticSamplingSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('probabilistic'), 'probabilistic'),
    percentage: v.pipe(v.number(), v.gtValue(0), v.maxValue(100)),
  }),
  v.metadata({ ref: 'ProbabilisticSampling' }),
)

export type ProbabilisticSampling = v.InferOutput<typeof ProbabilisticSamplingSchema>

export const PipelineConfigSamplingSchema = v.pipe(
  v.union([
    v.intersect([ProbabilisticSamplingSchema, v.object({ type: v.literal('probabilistic') })]),
    v.intersect([AttributeHashSamplingSchema, v.object({ type: v.literal('attribute_hash') })]),
  ]),
  v.metadata({ ref: 'PipelineConfigSampling' }),
)

export type PipelineConfigSampling = v.InferOutput<typeof PipelineConfigSamplingSchema>

export const LlmJudgeReferenceSchema = v.pipe(
  v.pipe(
    v.strictObject({
      slug: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9][a-z0-9-]*$/),
        v.minCodePoints(1),
        v.maxCodePoints(200),
      ),
      mapping: v.optional(v.record(v.string(), v.string())),
      sampling: v.optional(v.union([PipelineConfigSamplingSchema, v.null()])),
    }),
    v.description('The scorer selected to build a judge pipeline configuration.'),
  ),
  v.metadata({ ref: 'LlmJudgeReference' }),
)

export type LlmJudgeReference = v.InferOutput<typeof LlmJudgeReferenceSchema>

export const CreatePipelineRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()])),
    selectors: v.pipe(v.array(PipelineConfigSelectorSchema), v.minLength(1)),
    definitions: v.pipe(v.array(LlmJudgeReferenceSchema), v.minLength(1)),
    enabled: v.optional(v.boolean(), true),
  }),
  v.metadata({ ref: 'CreatePipelineRequest' }),
)

export type CreatePipelineRequest = v.InferOutput<typeof CreatePipelineRequestSchema>

export const ScorerKindSchema = v.pipe(v.literal('llm_judge'), v.metadata({ ref: 'ScorerKind' }))

export type ScorerKind = v.InferOutput<typeof ScorerKindSchema>

export const LlmJudgeParamsSchema = v.pipe(
  v.partial(
    v.strictObject({
      temperature: v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1.5)), v.null()]),
      top_p: v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
      max_tokens: v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      random_seed: v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
    }),
  ),
  v.metadata({ ref: 'LlmJudgeParams' }),
)

export type LlmJudgeParams = v.InferOutput<typeof LlmJudgeParamsSchema>

export const EvaluationBooleanResultSpecSchema = v.pipe(
  v.object({ type: v.optional(v.literal('boolean'), 'boolean') }),
  v.metadata({ ref: 'EvaluationBooleanResultSpec' }),
)

export type EvaluationBooleanResultSpec = v.InferOutput<typeof EvaluationBooleanResultSpecSchema>

export const EvaluationCategoricalResultSpecSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('categorical'), 'categorical'),
    labels: v.pipe(v.array(v.string()), v.minLength(1)),
  }),
  v.metadata({ ref: 'EvaluationCategoricalResultSpec' }),
)

export type EvaluationCategoricalResultSpec = v.InferOutput<
  typeof EvaluationCategoricalResultSpecSchema
>

export const EvaluationNumericResultSpecSchema = v.pipe(
  v.object({ type: v.optional(v.literal('numeric'), 'numeric'), min: v.number(), max: v.number() }),
  v.metadata({ ref: 'EvaluationNumericResultSpec' }),
)

export type EvaluationNumericResultSpec = v.InferOutput<typeof EvaluationNumericResultSpecSchema>

export const EvaluationResultSpecSchema = v.pipe(
  v.union([
    v.intersect([EvaluationBooleanResultSpecSchema, v.object({ type: v.literal('boolean') })]),
    v.intersect([
      EvaluationCategoricalResultSpecSchema,
      v.object({ type: v.literal('categorical') }),
    ]),
    v.intersect([EvaluationNumericResultSpecSchema, v.object({ type: v.literal('numeric') })]),
  ]),
  v.metadata({ ref: 'EvaluationResultSpec' }),
)

export type EvaluationResultSpec = v.InferOutput<typeof EvaluationResultSpecSchema>

export const LlmJudgeConfigSchema = v.pipe(
  v.strictObject({
    model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    params: v.optional(v.union([LlmJudgeParamsSchema, v.null()])),
    prompt_template: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20000)),
    output_spec: EvaluationResultSpecSchema,
  }),
  v.metadata({ ref: 'LlmJudgeConfig' }),
)

export type LlmJudgeConfig = v.InferOutput<typeof LlmJudgeConfigSchema>

export const CreateScorerRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()])),
    kind: ScorerKindSchema,
    config: LlmJudgeConfigSchema,
  }),
  v.metadata({ ref: 'CreateScorerRequest' }),
)

export type CreateScorerRequest = v.InferOutput<typeof CreateScorerRequestSchema>

export const DatasetImportResultSchema = v.pipe(
  v.pipe(
    v.object({
      requested_record_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
      imported_record_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
      skipped_record_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
    }),
    v.description('Source-agnostic counts for a completed dataset import.'),
  ),
  v.metadata({ ref: 'DatasetImportResult' }),
)

export type DatasetImportResult = v.InferOutput<typeof DatasetImportResultSchema>

export const PrincipalTypeSchema = v.pipe(
  v.picklist(['api_key', 'service_account', 'user']),
  v.metadata({ ref: 'PrincipalType' }),
)

export type PrincipalType = v.InferOutput<typeof PrincipalTypeSchema>

export const DatasetImportTaskSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    creator_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_type: v.optional(PrincipalTypeSchema, 'user'),
    dataset_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: BaseTaskStatusSchema,
    progress: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), v.null()]),
    ),
    message: v.optional(v.union([v.string(), v.null()])),
    result: v.optional(v.union([DatasetImportResultSchema, v.null()])),
  }),
  v.metadata({ ref: 'DatasetImportTask' }),
)

export type DatasetImportTask = v.InferOutput<typeof DatasetImportTaskSchema>

export const DatasetSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    name: v.string(),
    slug: v.string(),
    description: v.string(),
    owner_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    owner_type: v.optional(PrincipalTypeSchema, 'user'),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    metadata: v.optional(v.record(v.string(), JsonValueSchema)),
  }),
  v.metadata({ ref: 'Dataset' }),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DatasetPreviewSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    name: v.string(),
    slug: v.string(),
    description: v.string(),
    owner_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    owner_type: v.optional(PrincipalTypeSchema, 'user'),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    metadata: v.optional(v.record(v.string(), JsonValueSchema)),
  }),
  v.metadata({ ref: 'DatasetPreview' }),
)

export type DatasetPreview = v.InferOutput<typeof DatasetPreviewSchema>

export const DatasetQuerySplitSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The split the selected records carry as their label, e.g. `test`.'),
      ),
      path: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(512)), 'properties.split'),
        v.description(
          'Where the label is read in each record: `payload` or `properties`, then the nested keys.',
        ),
      ),
      record_count: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
          v.description('Records in the split when the run started. Set by the server.'),
        ),
      ),
    }),
    v.description('The split a run evaluated: the records whose label at `path` equals `key`.'),
  ),
  v.metadata({ ref: 'DatasetQuerySplit' }),
)

export type DatasetQuerySplit = v.InferOutput<typeof DatasetQuerySplitSchema>

export const DatasetQuerySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        offset: v.pipe(
          v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
          v.description(
            'Range selection: index of the first record, in the order the dataset lists its records (within the split when there is one).',
          ),
        ),
        limit: v.pipe(
          v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()]),
          v.description(
            'Range selection: most records selected from `offset`. Null means up to the end of the dataset.',
          ),
        ),
        record_ids: v.pipe(
          v.union([
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.minLength(1),
              v.maxLength(10000),
            ),
            v.null(),
          ]),
          v.description(
            'Record selection: the dataset records the run evaluated, in the order it evaluated them.',
          ),
        ),
        split: v.pipe(
          v.union([DatasetQuerySplitSchema, v.null()]),
          v.description(
            'Split selection: the records whose label at `split.path` equals `split.key`.',
          ),
        ),
        dataset_record_count: v.pipe(
          v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
          v.description(
            'Range or split selection: records in the dataset when the run started. Set by the server.',
          ),
        ),
      }),
    ),
    v.description(
      'The part of its dataset a run evaluated: a `split`, a range (`offset`, `limit`), both (a range\nwithin the split), or a list of `record_ids`.\n\nNull on a run that covers the whole dataset, or that has no dataset.',
    ),
  ),
  v.metadata({ ref: 'DatasetQuery' }),
)

export type DatasetQuery = v.InferOutput<typeof DatasetQuerySchema>

export const DatasetRecordPayloadSchema = v.pipe(
  v.pipe(v.any(), v.description('Caller-authored input object stored on a dataset record.')),
  v.metadata({ ref: 'DatasetRecordPayload' }),
)

export type DatasetRecordPayload = v.InferOutput<typeof DatasetRecordPayloadSchema>

export const DatasetRecordSourceSchema = v.pipe(
  v.picklist(['EXPLORER', 'UPLOADED_FILE', 'DIRECT_INPUT', 'PLAYGROUND', 'TELEMETRY_SPAN']),
  v.metadata({ ref: 'DatasetRecordSource' }),
)

export type DatasetRecordSource = v.InferOutput<typeof DatasetRecordSourceSchema>

export const DatasetRecordSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    dataset_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    payload: DatasetRecordPayloadSchema,
    properties: v.any(),
    source: DatasetRecordSourceSchema,
  }),
  v.metadata({ ref: 'DatasetRecord' }),
)

export type DatasetRecord = v.InferOutput<typeof DatasetRecordSchema>

export const DetectionPatternSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    regex: v.pipe(v.string(), v.minCodePoints(1)),
    category: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    confidence: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  }),
  v.metadata({ ref: 'DetectionPattern' }),
)

export type DetectionPattern = v.InferOutput<typeof DetectionPatternSchema>

export const DetectionDefinitionV1Schema = v.pipe(
  v.strictObject({
    target_attributes: v.pipe(v.array(v.string()), v.minLength(1)),
    patterns: v.pipe(v.array(DetectionPatternSchema), v.minLength(1)),
  }),
  v.metadata({ ref: 'DetectionDefinitionV1' }),
)

export type DetectionDefinitionV1 = v.InferOutput<typeof DetectionDefinitionV1Schema>

export const DisplayFormatSchema = v.pipe(
  v.pipe(
    v.picklist(['number', 'percent', 'integer']),
    v.description(
      "How an evaluator's numeric values render: ``percent``, ``integer`` or ``number``.",
    ),
  ),
  v.metadata({ ref: 'DisplayFormat' }),
)

export type DisplayFormat = v.InferOutput<typeof DisplayFormatSchema>

export const DisplaySpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        format: v.union([DisplayFormatSchema, v.null()]),
        unit: v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)), v.null()]),
        decimals: v.union([
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
          v.null(),
        ]),
        metric: v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)), v.null()]),
      }),
    ),
    v.description(
      'How the UI renders an evaluator\'s numeric values (scores, score-scale statistics, goal thresholds).\n\nDisplay only: stored values and computed statistics never change. ``percent`` reads the value as a\nfraction (0.63 renders as 63%), ``integer`` rounds it, ``number`` renders ``decimals`` decimals.\n``unit`` is a free suffix ("s", "ms", "chars"), not allowed with ``percent`` (its ``%`` is the unit).\nAll fields unset = the default rendering.\n\n``metric`` (run evaluators only) names the run evaluator metric this format applies to. Without it, the\nspec formats the main value and is the default format of every metric.',
    ),
  ),
  v.metadata({ ref: 'DisplaySpec' }),
)

export type DisplaySpec = v.InferOutput<typeof DisplaySpecSchema>

export const EditScorerRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)), v.null()]),
      description: v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()]),
      config: v.union([LlmJudgeConfigSchema, v.null()]),
    }),
  ),
  v.metadata({ ref: 'EditScorerRequest' }),
)

export type EditScorerRequest = v.InferOutput<typeof EditScorerRequestSchema>

export const EnumConstraintsSchema = v.pipe(
  v.partial(v.object({ options: v.union([v.array(v.string()), v.null()]) })),
  v.metadata({ ref: 'EnumConstraints' }),
)

export type EnumConstraints = v.InferOutput<typeof EnumConstraintsSchema>

export const RunOwnershipFilterSchema = v.pipe(
  v.pipe(
    v.object({
      combinator: v.optional(FilterCombinatorSchema, 'or'),
      creator_ids: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        [],
      ),
      project_ids: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        [],
      ),
      starred_by_me: v.optional(v.boolean(), false),
    }),
    v.description(
      'OR-able group isolating the "runs I care about" default (created by me OR in my starred projects).\n\nKept separate from the plain generic filters so it can OR internally while still AND-ing with\neverything else. The UI drives it via two sugar chips: "Created by me" writes `creator_ids`, and\n"Starred projects" sets `starred_by_me`. Dropping a chip clears its term and the OR collapses to the\nremaining one; dropping both leaves the group empty (no ownership scoping).\n\n`starred_by_me` is resolved server-side against the caller\'s favorites, so the client never has to\npage through projects to collect starred ids — and a caller with zero starred projects correctly\nmatches no runs (rather than falling through to the whole workspace). `project_ids` remains for\nexplicit, caller-supplied project scoping.',
    ),
  ),
  v.metadata({ ref: 'RunOwnershipFilter' }),
)

export type RunOwnershipFilter = v.InferOutput<typeof RunOwnershipFilterSchema>

export const TagFilterSchema = v.pipe(
  v.object({
    combinator: v.optional(FilterCombinatorSchema, 'and'),
    values: v.optional(v.array(v.string()), []),
  }),
  v.metadata({ ref: 'TagFilter' }),
)

export type TagFilter = v.InferOutput<typeof TagFilterSchema>

export const ScoreOperatorSchema = v.pipe(
  v.picklist(['gt', 'gte', 'lt', 'lte', 'eq']),
  v.metadata({ ref: 'ScoreOperator' }),
)

export type ScoreOperator = v.InferOutput<typeof ScoreOperatorSchema>

export const ScoreFilterSchema = v.pipe(
  v.object({
    evaluator_name: v.string(),
    metric: v.string(),
    operator: ScoreOperatorSchema,
    value: v.union([v.number(), v.string()]),
  }),
  v.metadata({ ref: 'ScoreFilter' }),
)

export type ScoreFilter = v.InferOutput<typeof ScoreFilterSchema>

export const ScoreFilterGroupSchema = v.pipe(
  v.object({
    combinator: v.optional(FilterCombinatorSchema, 'and'),
    filters: v.optional(v.array(ScoreFilterSchema), []),
  }),
  v.metadata({ ref: 'ScoreFilterGroup' }),
)

export type ScoreFilterGroup = v.InferOutput<typeof ScoreFilterGroupSchema>

export const GoalStatusSchema = v.pipe(
  v.picklist(['passed', 'failed', 'not_evaluated']),
  v.metadata({ ref: 'GoalStatus' }),
)

export type GoalStatus = v.InferOutput<typeof GoalStatusSchema>

export const GoalStatusFilterSchema = v.pipe(
  v.object({
    evaluator_name: v.optional(v.union([v.string(), v.null()])),
    values: v.pipe(v.array(GoalStatusSchema), v.minLength(1)),
  }),
  v.metadata({ ref: 'GoalStatusFilter' }),
)

export type GoalStatusFilter = v.InferOutput<typeof GoalStatusFilterSchema>

export const GoalStatusFilterGroupSchema = v.pipe(
  v.object({
    combinator: v.optional(FilterCombinatorSchema, 'and'),
    filters: v.optional(v.array(GoalStatusFilterSchema), []),
  }),
  v.metadata({ ref: 'GoalStatusFilterGroup' }),
)

export type GoalStatusFilterGroup = v.InferOutput<typeof GoalStatusFilterGroupSchema>

export const SystemNameFilterSchema = v.pipe(
  v.object({ value: v.string(), operator: v.optional(ContentSearchOperatorSchema, 'equals') }),
  v.metadata({ ref: 'SystemNameFilter' }),
)

export type SystemNameFilter = v.InferOutput<typeof SystemNameFilterSchema>

export const SystemNameFilterGroupSchema = v.pipe(
  v.object({
    combinator: v.optional(FilterCombinatorSchema, 'and'),
    filters: v.optional(v.array(SystemNameFilterSchema), []),
  }),
  v.metadata({ ref: 'SystemNameFilterGroup' }),
)

export type SystemNameFilterGroup = v.InferOutput<typeof SystemNameFilterGroupSchema>

export const SystemParamOperatorSchema = v.pipe(
  v.picklist(['eq', 'contains', 'gt', 'gte', 'lt', 'lte']),
  v.metadata({ ref: 'SystemParamOperator' }),
)

export type SystemParamOperator = v.InferOutput<typeof SystemParamOperatorSchema>

export const SystemParamFilterSchema = v.pipe(
  v.object({
    key: v.string(),
    operator: SystemParamOperatorSchema,
    value: v.union([v.number(), v.string(), v.boolean()]),
  }),
  v.metadata({ ref: 'SystemParamFilter' }),
)

export type SystemParamFilter = v.InferOutput<typeof SystemParamFilterSchema>

export const SystemParamFilterGroupSchema = v.pipe(
  v.object({
    combinator: v.optional(FilterCombinatorSchema, 'and'),
    filters: v.optional(v.array(SystemParamFilterSchema), []),
  }),
  v.metadata({ ref: 'SystemParamFilterGroup' }),
)

export type SystemParamFilterGroup = v.InferOutput<typeof SystemParamFilterGroupSchema>

export const SystemFilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.union([SystemNameFilterGroupSchema, v.null()]),
      params: v.union([SystemParamFilterGroupSchema, v.null()]),
    }),
  ),
  v.metadata({ ref: 'SystemFilter' }),
)

export type SystemFilter = v.InferOutput<typeof SystemFilterSchema>

export const MetadataFilterSchema = v.pipe(
  v.object({
    key: v.string(),
    operator: SystemParamOperatorSchema,
    value: v.union([v.number(), v.string(), v.boolean()]),
  }),
  v.metadata({ ref: 'MetadataFilter' }),
)

export type MetadataFilter = v.InferOutput<typeof MetadataFilterSchema>

export const MetadataFilterGroupSchema = v.pipe(
  v.object({
    combinator: v.optional(FilterCombinatorSchema, 'and'),
    filters: v.optional(v.array(MetadataFilterSchema), []),
  }),
  v.metadata({ ref: 'MetadataFilterGroup' }),
)

export type MetadataFilterGroup = v.InferOutput<typeof MetadataFilterGroupSchema>

export const EvaluationRunFilterInputSchema = v.pipe(
  v.partial(
    v.object({
      run_ids: v.union([
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.null(),
      ]),
      evaluation_ids: v.union([
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.null(),
      ]),
      creator_ids: v.union([
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.null(),
      ]),
      project_ids: v.union([
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.null(),
      ]),
      ownership: v.union([RunOwnershipFilterSchema, v.null()]),
      tags: v.union([TagFilterSchema, v.null()]),
      score_filters: v.union([ScoreFilterGroupSchema, v.null()]),
      goal_filters: v.union([GoalStatusFilterGroupSchema, v.null()]),
      system: v.union([SystemFilterSchema, v.null()]),
      metadata: v.union([MetadataFilterGroupSchema, v.null()]),
    }),
  ),
  v.metadata({ ref: 'EvaluationRunFilterInput' }),
)

export type EvaluationRunFilterInput = v.InferOutput<typeof EvaluationRunFilterInputSchema>

export const EvaluationRunScoreV2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    value: v.union([JsonValueSchema, v.null()]),
    rationale: v.optional(v.union([v.string(), v.null()])),
    metadata_: v.record(v.string(), JsonValueSchema),
    status: v.string(),
    error: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'EvaluationRunScoreV2' }),
)

export type EvaluationRunScoreV2 = v.InferOutput<typeof EvaluationRunScoreV2Schema>

export const NumericStatisticsSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('numeric'), 'numeric'),
    values: v.optional(v.union([v.array(ScalarStatisticValueSchema), v.null()])),
    sample_count: v.optional(v.pipe(v.number(), v.integer()), 0),
    avg: v.optional(v.union([v.number(), v.null()])),
    min: v.optional(v.union([v.number(), v.null()])),
    max: v.optional(v.union([v.number(), v.null()])),
    std: v.optional(v.union([v.number(), v.null()])),
    count: v.optional(v.pipe(v.number(), v.integer()), 0),
    expected_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    task_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    scorer_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    std_error: v.optional(v.union([v.number(), v.null()])),
  }),
  v.metadata({ ref: 'NumericStatistics' }),
)

export type NumericStatistics = v.InferOutput<typeof NumericStatisticsSchema>

export const UnsupportedStatisticsSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('unsupported'), 'unsupported'),
    count: v.pipe(v.number(), v.integer()),
    expected_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    task_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    scorer_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  }),
  v.metadata({ ref: 'UnsupportedStatistics' }),
)

export type UnsupportedStatistics = v.InferOutput<typeof UnsupportedStatisticsSchema>

export const EvaluatorStatisticsSchema = v.pipe(
  v.union([NumericStatisticsSchema, CategoricalStatisticsSchema, UnsupportedStatisticsSchema]),
  v.metadata({ ref: 'EvaluatorStatistics' }),
)

export type EvaluatorStatistics = v.InferOutput<typeof EvaluatorStatisticsSchema>

export const GoalResultItemSchema = v.pipe(
  v.object({
    metric: v.string(),
    operator: v.string(),
    target: v.optional(v.union([v.number(), v.null()])),
    target_min: v.optional(v.union([v.number(), v.null()])),
    target_max: v.optional(v.union([v.number(), v.null()])),
    actual: v.number(),
    passed: v.boolean(),
    direction: v.optional(v.union([v.picklist(['higher_is_better', 'lower_is_better']), v.null()])),
    coverage: v.optional(v.union([v.number(), v.null()])),
    min_coverage: v.optional(v.union([v.number(), v.null()])),
  }),
  v.metadata({ ref: 'GoalResultItem' }),
)

export type GoalResultItem = v.InferOutput<typeof GoalResultItemSchema>

export const MissingGoalItemSchema = v.pipe(
  v.pipe(
    v.object({
      metric: v.string(),
      operator: v.string(),
      target: v.optional(v.union([v.number(), v.null()])),
      target_min: v.optional(v.union([v.number(), v.null()])),
      target_max: v.optional(v.union([v.number(), v.null()])),
      message: v.string(),
    }),
    v.description(
      'A goal that fails with no number to show: a run evaluator goal on a metric the scorer did not return,\nor a goal whose statistic has no value and whose coverage is below its ``min_coverage``.\n\nKept out of ``results`` so ``GoalResultItem.actual`` stays a number for clients that require one.',
    ),
  ),
  v.metadata({ ref: 'MissingGoalItem' }),
)

export type MissingGoalItem = v.InferOutput<typeof MissingGoalItemSchema>

export const GoalResultSchema = v.pipe(
  v.object({
    passed: v.union([v.boolean(), v.null()]),
    results: v.array(GoalResultItemSchema),
    missing: v.optional(v.array(MissingGoalItemSchema), []),
  }),
  v.metadata({ ref: 'GoalResult' }),
)

export type GoalResult = v.InferOutput<typeof GoalResultSchema>

export const EvaluationRunGenerationV2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    output: v.union([JsonValueSchema, v.null()]),
    metadata_: v.record(v.string(), JsonValueSchema),
    status: v.string(),
    error: v.optional(v.union([v.string(), v.null()])),
    scores: v.optional(v.record(v.string(), v.array(EvaluationRunScoreV2Schema)), {}),
    statistics: v.optional(v.record(v.string(), EvaluatorStatisticsSchema), {}),
    goal_results: v.optional(v.record(v.string(), GoalResultSchema), {}),
  }),
  v.metadata({ ref: 'EvaluationRunGenerationV2' }),
)

export type EvaluationRunGenerationV2 = v.InferOutput<typeof EvaluationRunGenerationV2Schema>

export const EvaluationRunOutputRecordV2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    metadata_: v.record(v.string(), JsonValueSchema),
    record_info: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
    generations: v.optional(v.array(EvaluationRunGenerationV2Schema), []),
    statistics: v.optional(v.record(v.string(), EvaluatorStatisticsSchema), {}),
    goal_results: v.optional(v.record(v.string(), GoalResultSchema), {}),
  }),
  v.metadata({ ref: 'EvaluationRunOutputRecordV2' }),
)

export type EvaluationRunOutputRecordV2 = v.InferOutput<typeof EvaluationRunOutputRecordV2Schema>

export const RecordSortFieldSchema = v.pipe(
  v.literal('created_at'),
  v.metadata({ ref: 'RecordSortField' }),
)

export type RecordSortField = v.InferOutput<typeof RecordSortFieldSchema>

export const SortDirectionSchema = v.pipe(
  v.picklist(['asc', 'desc']),
  v.metadata({ ref: 'SortDirection' }),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const FieldSortInputSchema = v.pipe(
  v.object({
    kind: v.optional(v.literal('field'), 'field'),
    field: RecordSortFieldSchema,
    direction: v.optional(SortDirectionSchema, 'asc'),
  }),
  v.metadata({ ref: 'FieldSortInput' }),
)

export type FieldSortInput = v.InferOutput<typeof FieldSortInputSchema>

export const NumericScoreMetricSchema = v.pipe(
  v.picklist(['avg', 'min', 'max', 'std']),
  v.metadata({ ref: 'NumericScoreMetric' }),
)

export type NumericScoreMetric = v.InferOutput<typeof NumericScoreMetricSchema>

export const ScoreSortInputSchema = v.pipe(
  v.object({
    kind: v.optional(v.literal('score'), 'score'),
    evaluator_name: v.string(),
    metric: v.optional(NumericScoreMetricSchema, 'avg'),
    direction: v.optional(SortDirectionSchema, 'asc'),
  }),
  v.metadata({ ref: 'ScoreSortInput' }),
)

export type ScoreSortInput = v.InferOutput<typeof ScoreSortInputSchema>

export const EvaluationRunRecordFilterInputSchema = v.pipe(
  v.partial(
    v.object({
      input_filters: v.union([ContentSearchFilterGroupSchema, v.null()]),
      output_filters: v.union([ContentSearchFilterGroupSchema, v.null()]),
      score_filters: v.union([ScoreFilterGroupSchema, v.null()]),
      goal_filters: v.union([GoalStatusFilterGroupSchema, v.null()]),
      sort: v.union([
        v.union([
          v.intersect([FieldSortInputSchema, v.object({ kind: v.literal('field') })]),
          v.intersect([ScoreSortInputSchema, v.object({ kind: v.literal('score') })]),
        ]),
        v.null(),
      ]),
    }),
  ),
  v.metadata({ ref: 'EvaluationRunRecordFilterInput' }),
)

export type EvaluationRunRecordFilterInput = v.InferOutput<
  typeof EvaluationRunRecordFilterInputSchema
>

export const EvaluationRunRecordV2ResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    input: JsonValueSchema,
    dataset_record_id: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
    output_record: v.optional(v.union([EvaluationRunOutputRecordV2Schema, v.null()])),
  }),
  v.metadata({ ref: 'EvaluationRunRecordV2Response' }),
)

export type EvaluationRunRecordV2Response = v.InferOutput<
  typeof EvaluationRunRecordV2ResponseSchema
>

export const ScoreMetricSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      value: v.union([v.pipe(v.number(), v.integer()), v.number()]),
    }),
    v.description(
      'One named number of a run evaluator score. Stored and sent as an ordered list (JSONB keeps no key order).',
    ),
  ),
  v.metadata({ ref: 'ScoreMetric' }),
)

export type ScoreMetric = v.InferOutput<typeof ScoreMetricSchema>

export const EvaluationRunRunScoreV2Schema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      deleted_at: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      value: v.union([JsonValueSchema, v.null()]),
      rationale: v.optional(v.union([v.string(), v.null()])),
      metadata_: v.record(v.string(), JsonValueSchema),
      status: v.string(),
      error: v.optional(v.union([v.string(), v.null()])),
      metrics: v.optional(v.array(ScoreMetricSchema), []),
    }),
    v.description("A run evaluator's score: a per-record score plus its metrics."),
  ),
  v.metadata({ ref: 'EvaluationRunRunScoreV2' }),
)

export type EvaluationRunRunScoreV2 = v.InferOutput<typeof EvaluationRunRunScoreV2Schema>

export const SimpleNumericStatisticSpecSchema = v.pipe(
  v.pipe(
    v.object({
      kind: v.picklist(['avg', 'sum', 'min', 'max', 'std', 'count']),
      weight_key: v.optional(v.union([v.string(), v.null()])),
      goal: v.optional(v.union([GoalSpecSchema, v.null()])),
    }),
    v.description(
      "A scalar numeric reduction (``avg``/``sum``/``min``/``max``/``std``/``count``).\n\n``weight_key`` (``avg`` only) turns the mean into a weighted mean, ``sum(w * x) / sum(w)``, where\neach score's weight ``w`` is read from its ``metadata`` under that key. Scores whose weight is\nmissing, non-numeric or negative are left out of that statistic.",
    ),
  ),
  v.metadata({ ref: 'SimpleNumericStatisticSpec' }),
)

export type SimpleNumericStatisticSpec = v.InferOutput<typeof SimpleNumericStatisticSpecSchema>

export const PercentileStatisticSpecSchema = v.pipe(
  v.pipe(
    v.object({
      kind: v.optional(v.literal('percentile'), 'percentile'),
      percentile: v.union([v.number(), v.pipe(v.number(), v.integer())]),
      goal: v.optional(v.union([GoalSpecSchema, v.null()])),
    }),
    v.description(
      'The ``p``-th percentile (``0 &lt;= p &lt;= 100``), computed with the type-7 algorithm.',
    ),
  ),
  v.metadata({ ref: 'PercentileStatisticSpec' }),
)

export type PercentileStatisticSpec = v.InferOutput<typeof PercentileStatisticSpecSchema>

export const PassStatisticSpecSchema = v.pipe(
  v.pipe(
    v.object({
      kind: v.picklist(['pass_at', 'pass_k']),
      k: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      threshold: v.union([v.number(), v.pipe(v.number(), v.integer())]),
      goal: v.optional(v.union([GoalSpecSchema, v.null()])),
    }),
    v.description(
      'A pass statistic over the generations of each output record (``pass_at`` = pass@k,\n``pass_k`` = pass^k).\n\nA pass statistic counts GENERATIONS, not scores (the recompute path carries each score\'s\n``output_record_id`` and its generation id). A generation scored several times\n(``num_scores > 1``) takes the mean of its successful numeric scores and passes when that mean is\n``>= threshold``. With ``n`` generations that have a successful score and ``c`` passing ones on\none record, ``pass_at`` contributes ``1 - C(n-c, k)/C(n, k)`` and ``pass_k`` contributes\n``C(c, k)/C(n, k)`` (the unbiased Codex / tau-bench estimators; with ``n = k`` they reduce to\n"any passed" / "all passed"). Records with ``n &lt; k`` are excluded, so a record with an errored\ngeneration (no successful score) drops out when ``k = num_generations``. The value is the mean\nover the included records, with ``sample_count`` = their number (``None`` when none).\n\n``k`` must be an explicit integer >= 1: the SDKs resolve ``k=None`` (the run\'s\n``num_generations``) before the declaration reaches the backend.',
    ),
  ),
  v.metadata({ ref: 'PassStatisticSpec' }),
)

export type PassStatisticSpec = v.InferOutput<typeof PassStatisticSpecSchema>

export const MetricDirectionSpecSchema = v.pipe(
  v.pipe(
    v.object({
      metric: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      direction: v.picklist(['maximize', 'minimize']),
    }),
    v.description(
      "Which way a run evaluator metric improves. The main value's direction stays the evaluator's ``direction``.",
    ),
  ),
  v.metadata({ ref: 'MetricDirectionSpec' }),
)

export type MetricDirectionSpec = v.InferOutput<typeof MetricDirectionSpecSchema>

export const EvaluatorV2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    name: v.string(),
    description: v.union([v.string(), v.null()]),
    tags: v.array(v.string()),
    num_scores: v.pipe(v.number(), v.integer()),
    goal: v.optional(v.union([GoalSpecSchema, v.null()])),
    aggregate_goal: v.optional(v.union([GoalSpecSchema, v.null()])),
    statistics: v.optional(
      v.union([
        v.array(
          v.union([
            v.intersect([
              SimpleNumericStatisticSpecSchema,
              v.object({ kind: v.picklist(['avg', 'count', 'max', 'min', 'std', 'sum']) }),
            ]),
            v.intersect([
              PercentileStatisticSpecSchema,
              v.object({ kind: v.literal('percentile') }),
            ]),
            v.intersect([
              ClassificationStatisticSpecSchema,
              v.object({ kind: v.picklist(['f1', 'precision', 'recall']) }),
            ]),
            v.intersect([
              PassStatisticSpecSchema,
              v.object({ kind: v.picklist(['pass_at', 'pass_k']) }),
            ]),
          ]),
        ),
        v.null(),
      ]),
    ),
    weight: v.optional(v.number(), 1),
    direction: v.optional(v.union([v.picklist(['maximize', 'minimize']), v.null()])),
    min_value: v.optional(v.union([v.number(), v.null()])),
    max_value: v.optional(v.union([v.number(), v.null()])),
    display: v.optional(v.union([v.array(DisplaySpecSchema), v.null()])),
    goals: v.optional(v.union([v.array(GoalSpecSchema), v.null()])),
    metric_directions: v.optional(v.union([v.array(MetricDirectionSpecSchema), v.null()])),
  }),
  v.metadata({ ref: 'EvaluatorV2' }),
)

export type EvaluatorV2 = v.InferOutput<typeof EvaluatorV2Schema>

export const SystemV2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    name: v.string(),
    params: v.record(
      v.string(),
      v.union([v.string(), v.pipe(v.number(), v.integer()), v.number(), v.boolean()]),
    ),
    kind: v.optional(v.string(), 'custom'),
    spec: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
  }),
  v.metadata({ ref: 'SystemV2' }),
)

export type SystemV2 = v.InferOutput<typeof SystemV2Schema>

export const RunOptimizationRefSchema = v.pipe(
  v.pipe(
    v.object({
      optimization_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
    }),
    v.description(
      'Typed run→optimization back-ref, derived at read from the optimization_run link.\n\nNot stored on the run (single source of truth = optimization_run); lets a run row show\nits optimization (id + name) without an extra request per run.',
    ),
  ),
  v.metadata({ ref: 'RunOptimizationRef' }),
)

export type RunOptimizationRef = v.InferOutput<typeof RunOptimizationRefSchema>

export const EvaluationRunV2ResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    creator_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_type: v.optional(PrincipalTypeSchema, 'user'),
    evaluation_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    description: v.union([v.string(), v.null()]),
    tags: v.array(v.string()),
    metadata_: v.record(v.string(), JsonValueSchema),
    num_generations: v.pipe(v.number(), v.integer()),
    run_info: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
    status: v.optional(v.string(), 'completed'),
    record_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
        ),
      ),
    ),
    failed_record_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
        ),
      ),
    ),
    dataset_id: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
    dataset_query: v.optional(v.union([DatasetQuerySchema, v.null()])),
    evaluators: v.array(EvaluatorV2Schema),
    run_evaluators: v.optional(v.array(EvaluatorV2Schema), []),
    system: v.optional(v.union([SystemV2Schema, v.null()])),
    statistics: v.optional(v.record(v.string(), EvaluatorStatisticsSchema), {}),
    goal_results: v.optional(v.record(v.string(), GoalResultSchema), {}),
    passed: v.optional(v.union([v.boolean(), v.null()])),
    run_scores: v.optional(v.record(v.string(), EvaluationRunRunScoreV2Schema), {}),
    optimization: v.optional(v.union([RunOptimizationRefSchema, v.null()])),
  }),
  v.metadata({ ref: 'EvaluationRunV2Response' }),
)

export type EvaluationRunV2Response = v.InferOutput<typeof EvaluationRunV2ResponseSchema>

export const RunEvaluationSummarySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    slug: v.string(),
  }),
  v.metadata({ ref: 'RunEvaluationSummary' }),
)

export type RunEvaluationSummary = v.InferOutput<typeof RunEvaluationSummarySchema>

export const RunProjectSummarySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    slug: v.string(),
  }),
  v.metadata({ ref: 'RunProjectSummary' }),
)

export type RunProjectSummary = v.InferOutput<typeof RunProjectSummarySchema>

export const EvaluationRunV2WithRefsResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    creator_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_type: v.optional(PrincipalTypeSchema, 'user'),
    evaluation_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    description: v.union([v.string(), v.null()]),
    tags: v.array(v.string()),
    metadata_: v.record(v.string(), JsonValueSchema),
    num_generations: v.pipe(v.number(), v.integer()),
    run_info: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
    status: v.optional(v.string(), 'completed'),
    record_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
        ),
      ),
    ),
    failed_record_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
        ),
      ),
    ),
    dataset_id: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
    dataset_query: v.optional(v.union([DatasetQuerySchema, v.null()])),
    evaluators: v.array(EvaluatorV2Schema),
    run_evaluators: v.optional(v.array(EvaluatorV2Schema), []),
    system: v.optional(v.union([SystemV2Schema, v.null()])),
    statistics: v.optional(v.record(v.string(), EvaluatorStatisticsSchema), {}),
    goal_results: v.optional(v.record(v.string(), GoalResultSchema), {}),
    passed: v.optional(v.union([v.boolean(), v.null()])),
    run_scores: v.optional(v.record(v.string(), EvaluationRunRunScoreV2Schema), {}),
    optimization: v.optional(v.union([RunOptimizationRefSchema, v.null()])),
    evaluation: v.optional(v.union([RunEvaluationSummarySchema, v.null()])),
    project: v.optional(v.union([RunProjectSummarySchema, v.null()])),
  }),
  v.metadata({ ref: 'EvaluationRunV2WithRefsResponse' }),
)

export type EvaluationRunV2WithRefsResponse = v.InferOutput<
  typeof EvaluationRunV2WithRefsResponseSchema
>

export const EvaluationV2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_type: v.optional(PrincipalTypeSchema, 'user'),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    slug: v.string(),
    description: v.union([v.string(), v.null()]),
    tags: v.array(v.string()),
    metadata_: v.record(v.string(), JsonValueSchema),
    is_favorite: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'EvaluationV2' }),
)

export type EvaluationV2 = v.InferOutput<typeof EvaluationV2Schema>

export const PaginatedResultEvaluationV2Schema = v.pipe(
  v.object({
    results: v.optional(v.array(EvaluationV2Schema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultEvaluationV2' }),
)

export type PaginatedResultEvaluationV2 = v.InferOutput<typeof PaginatedResultEvaluationV2Schema>

export const EvaluationsV2Schema = v.pipe(
  v.object({ evaluations: PaginatedResultEvaluationV2Schema }),
  v.metadata({ ref: 'EvaluationsV2' }),
)

export type EvaluationsV2 = v.InferOutput<typeof EvaluationsV2Schema>

export const PipelineConfigHeaderSchema = v.pipe(
  v.partial(v.strictObject({ value: v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]) })),
  v.metadata({ ref: 'PipelineConfigHeader' }),
)

export type PipelineConfigHeader = v.InferOutput<typeof PipelineConfigHeaderSchema>

export const OTLPDestinationSchema = v.pipe(
  v.strictObject({
    protocol: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    endpoint: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
    insecure: v.optional(v.boolean(), false),
    headers: v.optional(v.record(v.string(), PipelineConfigHeaderSchema)),
  }),
  v.metadata({ ref: 'OTLPDestination' }),
)

export type OTLPDestination = v.InferOutput<typeof OTLPDestinationSchema>

export const ExportDefinitionV1Schema = v.pipe(
  v.strictObject({ destination: OTLPDestinationSchema }),
  v.metadata({ ref: 'ExportDefinitionV1' }),
)

export type ExportDefinitionV1 = v.InferOutput<typeof ExportDefinitionV1Schema>

export const FloatConstraintsSchema = v.pipe(
  v.partial(
    v.object({ min: v.union([v.number(), v.null()]), max: v.union([v.number(), v.null()]) }),
  ),
  v.metadata({ ref: 'FloatConstraints' }),
)

export type FloatConstraints = v.InferOutput<typeof FloatConstraintsSchema>

export const GetLogFieldOptionsSchema = v.pipe(
  v.object({ options: v.union([v.array(v.string()), v.null()]) }),
  v.metadata({ ref: 'GetLogFieldOptions' }),
)

export type GetLogFieldOptions = v.InferOutput<typeof GetLogFieldOptionsSchema>

export const MetricAggregationSchema = v.pipe(
  v.picklist(['count', 'count_distinct', 'sum', 'avg', 'min', 'max', 'p50', 'p90', 'p95', 'p99']),
  v.metadata({ ref: 'MetricAggregation' }),
)

export type MetricAggregation = v.InferOutput<typeof MetricAggregationSchema>

export const OtelFieldDefinitionSchema = v.pipe(
  v.object({
    name: v.string(),
    label: v.string(),
    type: v.picklist(['ENUM', 'TEXT', 'INT', 'FLOAT', 'BOOL', 'TIMESTAMP', 'ARRAY', 'MAP']),
    group: v.optional(v.union([v.string(), v.null()])),
    source_attribute_key: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
        ),
      ),
    ),
    supported_operators: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.metadata({ readOnly: true }),
    ),
    supported_aggregations: v.pipe(
      v.array(MetricAggregationSchema),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'OtelFieldDefinition' }),
)

export type OtelFieldDefinition = v.InferOutput<typeof OtelFieldDefinitionSchema>

export const GetLogFieldsSchema = v.pipe(
  v.object({ field_definitions: v.array(OtelFieldDefinitionSchema) }),
  v.metadata({ ref: 'GetLogFields' }),
)

export type GetLogFields = v.InferOutput<typeof GetLogFieldsSchema>

export const GetLogSchema = v.pipe(
  v.object({
    customer_id: v.string(),
    organization_id: v.string(),
    workspace_id: v.string(),
    user_id: v.string(),
    service_account_id: v.optional(v.string(), ''),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    trace_id: v.string(),
    span_id: v.string(),
    trace_flags: v.pipe(v.number(), v.integer()),
    severity_text: v.string(),
    severity_number: v.pipe(v.number(), v.integer()),
    service_name: v.string(),
    body: v.string(),
    event_name: v.string(),
    resource_schema_url: v.string(),
    resource_attributes: v.record(v.string(), v.string()),
    scope_schema_url: v.string(),
    scope_name: v.string(),
    scope_version: v.string(),
    scope_attributes: v.record(v.string(), v.string()),
    log_attributes: v.record(v.string(), v.string()),
  }),
  v.metadata({ ref: 'GetLog' }),
)

export type GetLog = v.InferOutput<typeof GetLogSchema>

export const FeedResultGetLogSchema = v.pipe(
  v.partial(
    v.object({
      results: v.array(GetLogSchema),
      next: v.union([v.string(), v.null()]),
      cursor: v.union([v.string(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'FeedResultGetLog' }),
)

export type FeedResultGetLog = v.InferOutput<typeof FeedResultGetLogSchema>

export const GetLogsSchema = v.pipe(
  v.object({ logs: FeedResultGetLogSchema }),
  v.metadata({ ref: 'GetLogs' }),
)

export type GetLogs = v.InferOutput<typeof GetLogsSchema>

export const OtelEnumFieldDefinitionSchema = v.pipe(
  v.object({
    name: v.string(),
    label: v.string(),
    type: v.optional(v.literal('ENUM'), 'ENUM'),
    group: v.optional(v.union([v.string(), v.null()])),
    source_attribute_key: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
        ),
      ),
    ),
    constraints: v.optional(v.union([EnumConstraintsSchema, v.null()])),
    supported_operators: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.metadata({ readOnly: true }),
    ),
    supported_aggregations: v.pipe(
      v.array(MetricAggregationSchema),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'OtelEnumFieldDefinition' }),
)

export type OtelEnumFieldDefinition = v.InferOutput<typeof OtelEnumFieldDefinitionSchema>

export const OtelFloatFieldDefinitionSchema = v.pipe(
  v.object({
    name: v.string(),
    label: v.string(),
    type: v.optional(v.literal('FLOAT'), 'FLOAT'),
    group: v.optional(v.union([v.string(), v.null()])),
    source_attribute_key: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
        ),
      ),
    ),
    constraints: v.optional(v.union([FloatConstraintsSchema, v.null()])),
    supported_operators: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.metadata({ readOnly: true }),
    ),
    supported_aggregations: v.pipe(
      v.array(MetricAggregationSchema),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'OtelFloatFieldDefinition' }),
)

export type OtelFloatFieldDefinition = v.InferOutput<typeof OtelFloatFieldDefinitionSchema>

export const GetPipelineResultFieldsSchema = v.pipe(
  v.object({
    field_definitions: v.array(
      v.union([
        v.intersect([OtelEnumFieldDefinitionSchema, v.object({ type: v.literal('ENUM') })]),
        v.intersect([OtelFloatFieldDefinitionSchema, v.object({ type: v.literal('FLOAT') })]),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetPipelineResultFields' }),
)

export type GetPipelineResultFields = v.InferOutput<typeof GetPipelineResultFieldsSchema>

export const PipelineResultSchema = v.pipe(
  v.object({
    trace_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
    span_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)),
    span_name: v.string(),
    operation_name: v.string(),
    tool_name: v.string(),
    duration_ns: v.pipe(v.number(), v.integer()),
    evaluated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    judge_scores: v.record(v.string(), v.number()),
    judge_labels: v.record(v.string(), v.string()),
    judge_explanations: v.record(v.string(), v.string()),
  }),
  v.metadata({ ref: 'PipelineResult' }),
)

export type PipelineResult = v.InferOutput<typeof PipelineResultSchema>

export const FeedResultGetPipelineResultSchema = v.pipe(
  v.partial(
    v.object({
      results: v.array(PipelineResultSchema),
      next: v.union([v.string(), v.null()]),
      cursor: v.union([v.string(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'FeedResultGetPipelineResult' }),
)

export type FeedResultGetPipelineResult = v.InferOutput<typeof FeedResultGetPipelineResultSchema>

export const GetPipelineResultsSchema = v.pipe(
  v.object({ pipeline_results: FeedResultGetPipelineResultSchema }),
  v.metadata({ ref: 'GetPipelineResults' }),
)

export type GetPipelineResults = v.InferOutput<typeof GetPipelineResultsSchema>

export const GetSpanEvaluationFieldOptionsSchema = v.pipe(
  v.object({ options: v.union([v.array(v.string()), v.null()]) }),
  v.metadata({ ref: 'GetSpanEvaluationFieldOptions' }),
)

export type GetSpanEvaluationFieldOptions = v.InferOutput<
  typeof GetSpanEvaluationFieldOptionsSchema
>

export const GetSpanEvaluationFieldsSchema = v.pipe(
  v.object({ field_definitions: v.array(OtelFieldDefinitionSchema) }),
  v.metadata({ ref: 'GetSpanEvaluationFields' }),
)

export type GetSpanEvaluationFields = v.InferOutput<typeof GetSpanEvaluationFieldsSchema>

export const GetSpanEvaluationSchema = v.pipe(
  v.object({
    customer_id: v.string(),
    organization_id: v.string(),
    workspace_id: v.string(),
    user_id: v.string(),
    service_account_id: v.optional(v.string(), ''),
    trace_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
    span_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)),
    response_id: v.string(),
    conversation_id: v.string(),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    evaluation_name: v.string(),
    score_value: v.number(),
    score_label: v.string(),
    explanation: v.string(),
    metadata: v.record(v.string(), v.string()),
  }),
  v.metadata({ ref: 'GetSpanEvaluation' }),
)

export type GetSpanEvaluation = v.InferOutput<typeof GetSpanEvaluationSchema>

export const FeedResultGetSpanEvaluationSchema = v.pipe(
  v.partial(
    v.object({
      results: v.array(GetSpanEvaluationSchema),
      next: v.union([v.string(), v.null()]),
      cursor: v.union([v.string(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'FeedResultGetSpanEvaluation' }),
)

export type FeedResultGetSpanEvaluation = v.InferOutput<typeof FeedResultGetSpanEvaluationSchema>

export const GetSpanEvaluationsSchema = v.pipe(
  v.object({ span_evaluations: FeedResultGetSpanEvaluationSchema }),
  v.metadata({ ref: 'GetSpanEvaluations' }),
)

export type GetSpanEvaluations = v.InferOutput<typeof GetSpanEvaluationsSchema>

export const GetSpanFieldOptionsSchema = v.pipe(
  v.object({ options: v.union([v.array(v.string()), v.null()]) }),
  v.metadata({ ref: 'GetSpanFieldOptions' }),
)

export type GetSpanFieldOptions = v.InferOutput<typeof GetSpanFieldOptionsSchema>

export const GetSpanFieldsSchema = v.pipe(
  v.object({ field_definitions: v.array(OtelFieldDefinitionSchema) }),
  v.metadata({ ref: 'GetSpanFields' }),
)

export type GetSpanFields = v.InferOutput<typeof GetSpanFieldsSchema>

export const GetSpanSchema = v.pipe(
  v.object({
    customer_id: v.string(),
    organization_id: v.string(),
    workspace_id: v.string(),
    user_id: v.string(),
    service_account_id: v.optional(v.string(), ''),
    trace_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
    span_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)),
    parent_span_id: v.string(),
    trace_state: v.string(),
    start_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    duration_ns: v.pipe(v.number(), v.integer()),
    span_name: v.string(),
    span_kind: v.string(),
    service_name: v.string(),
    status_code: v.picklist(['Error', 'Ok', 'Unset']),
    status_message: v.string(),
    error_type: v.string(),
    operation_name: v.string(),
    provider_name: v.string(),
    request_model: v.string(),
    response_model: v.string(),
    response_id: v.string(),
    output_type: v.string(),
    conversation_id: v.string(),
    data_source_id: v.string(),
    agent_id: v.string(),
    agent_name: v.string(),
    agent_version: v.string(),
    agent_description: v.string(),
    workflow_name: v.string(),
    prompt_name: v.string(),
    tool_name: v.string(),
    tool_type: v.string(),
    tool_call_id: v.string(),
    input_messages: v.string(),
    output_messages: v.string(),
    system_instructions: v.string(),
    tool_definitions: v.string(),
    tool_call_arguments: v.string(),
    tool_call_result: v.string(),
    request_choice_count: v.pipe(v.number(), v.integer()),
    request_max_tokens: v.pipe(v.number(), v.integer()),
    request_temperature: v.union([v.number(), v.null()]),
    request_top_p: v.union([v.number(), v.null()]),
    request_top_k: v.union([v.number(), v.null()]),
    request_presence_penalty: v.union([v.number(), v.null()]),
    request_frequency_penalty: v.union([v.number(), v.null()]),
    request_seed: v.pipe(v.number(), v.integer()),
    request_stop_sequences: v.array(v.string()),
    request_encoding_formats: v.array(v.string()),
    response_finish_reasons: v.array(v.string()),
    usage_input_tokens: v.pipe(v.number(), v.integer()),
    usage_output_tokens: v.pipe(v.number(), v.integer()),
    usage_cache_read_input_tokens: v.pipe(v.number(), v.integer()),
    usage_cache_creation_input_tokens: v.pipe(v.number(), v.integer()),
    resource_attributes: v.record(v.string(), v.string()),
    span_attributes: v.record(v.string(), v.string()),
    scope_name: v.string(),
    scope_version: v.string(),
  }),
  v.metadata({ ref: 'GetSpan' }),
)

export type GetSpan = v.InferOutput<typeof GetSpanSchema>

export const FeedResultGetSpanSchema = v.pipe(
  v.partial(
    v.object({
      results: v.array(GetSpanSchema),
      next: v.union([v.string(), v.null()]),
      cursor: v.union([v.string(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'FeedResultGetSpan' }),
)

export type FeedResultGetSpan = v.InferOutput<typeof FeedResultGetSpanSchema>

export const GetSpansSchema = v.pipe(
  v.object({ spans: FeedResultGetSpanSchema }),
  v.metadata({ ref: 'GetSpans' }),
)

export type GetSpans = v.InferOutput<typeof GetSpansSchema>

export const GetTraceFieldOptionsSchema = v.pipe(
  v.object({ options: v.union([v.array(v.string()), v.null()]) }),
  v.metadata({ ref: 'GetTraceFieldOptions' }),
)

export type GetTraceFieldOptions = v.InferOutput<typeof GetTraceFieldOptionsSchema>

export const GetTraceFieldsSchema = v.pipe(
  v.object({ field_definitions: v.array(OtelFieldDefinitionSchema) }),
  v.metadata({ ref: 'GetTraceFields' }),
)

export type GetTraceFields = v.InferOutput<typeof GetTraceFieldsSchema>

export const GetTraceSchema = v.pipe(
  v.object({
    customer_id: v.string(),
    organization_id: v.string(),
    workspace_id: v.string(),
    user_id: v.string(),
    service_account_id: v.optional(v.string(), ''),
    trace_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
    root_span_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)),
    root_span_name: v.string(),
    start_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    duration_ns: v.pipe(v.number(), v.integer()),
    service_name: v.string(),
    environment: v.string(),
    conversation_id: v.string(),
    workflow_name: v.string(),
    agent_id: v.string(),
    agent_name: v.string(),
    status_code: v.picklist(['Error', 'Unset']),
    error_count: v.pipe(v.number(), v.integer()),
    span_count: v.pipe(v.number(), v.integer()),
    gen_ai_span_count: v.pipe(v.number(), v.integer()),
    llm_call_count: v.pipe(v.number(), v.integer()),
    tool_call_count: v.pipe(v.number(), v.integer()),
    retrieval_count: v.pipe(v.number(), v.integer()),
    evaluation_count: v.pipe(v.number(), v.integer()),
    input_tokens: v.pipe(v.number(), v.integer()),
    output_tokens: v.pipe(v.number(), v.integer()),
    cache_read_input_tokens: v.pipe(v.number(), v.integer()),
    cache_creation_input_tokens: v.pipe(v.number(), v.integer()),
    models_used: v.array(v.string()),
    tools_used: v.array(v.string()),
    first_turn_last_input_message: v.string(),
    first_turn_last_output_message: v.string(),
    last_turn_last_input_message: v.string(),
    last_turn_last_output_message: v.string(),
  }),
  v.metadata({ ref: 'GetTrace' }),
)

export type GetTrace = v.InferOutput<typeof GetTraceSchema>

export const FeedResultGetTraceSchema = v.pipe(
  v.partial(
    v.object({
      results: v.array(GetTraceSchema),
      next: v.union([v.string(), v.null()]),
      cursor: v.union([v.string(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'FeedResultGetTrace' }),
)

export type FeedResultGetTrace = v.InferOutput<typeof FeedResultGetTraceSchema>

export const GetTracesSchema = v.pipe(
  v.object({ traces: FeedResultGetTraceSchema }),
  v.metadata({ ref: 'GetTraces' }),
)

export type GetTraces = v.InferOutput<typeof GetTracesSchema>

export const GranularitySchema = v.pipe(
  v.picklist(['auto', 'second', 'minute', 'hour', 'day', 'week', 'month']),
  v.metadata({ ref: 'Granularity' }),
)

export type Granularity = v.InferOutput<typeof GranularitySchema>

export const JudgeDefinitionV1Schema = v.pipe(
  v.pipe(
    v.strictObject({
      model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      prompt: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20000)),
      temperature: v.optional(
        v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1.5)), v.null()]),
      ),
      top_p: v.optional(v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()])),
      max_tokens: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
      random_seed: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
      result_spec: EvaluationResultSpecSchema,
      mapping: v.optional(v.record(v.string(), v.string())),
      use_cache: v.optional(v.boolean(), true),
    }),
    v.description('The fully materialized LLM judge behavior stored in a pipeline config.'),
  ),
  v.metadata({ ref: 'JudgeDefinitionV1' }),
)

export type JudgeDefinitionV1 = v.InferOutput<typeof JudgeDefinitionV1Schema>

export const PaginatedResultEvaluationRunRecordV2ResponseSchema = v.pipe(
  v.object({
    results: v.optional(v.array(EvaluationRunRecordV2ResponseSchema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultEvaluationRunRecordV2Response' }),
)

export type PaginatedResultEvaluationRunRecordV2Response = v.InferOutput<
  typeof PaginatedResultEvaluationRunRecordV2ResponseSchema
>

export const ListEvaluationRunRecordsResponseSchema = v.pipe(
  v.object({ records: PaginatedResultEvaluationRunRecordV2ResponseSchema }),
  v.metadata({ ref: 'ListEvaluationRunRecordsResponse' }),
)

export type ListEvaluationRunRecordsResponse = v.InferOutput<
  typeof ListEvaluationRunRecordsResponseSchema
>

export const PaginatedResultEvaluationRunV2ResponseSchema = v.pipe(
  v.object({
    results: v.optional(v.array(EvaluationRunV2ResponseSchema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultEvaluationRunV2Response' }),
)

export type PaginatedResultEvaluationRunV2Response = v.InferOutput<
  typeof PaginatedResultEvaluationRunV2ResponseSchema
>

export const ListEvaluationRunsResponseSchema = v.pipe(
  v.object({ runs: PaginatedResultEvaluationRunV2ResponseSchema }),
  v.metadata({ ref: 'ListEvaluationRunsResponse' }),
)

export type ListEvaluationRunsResponse = v.InferOutput<typeof ListEvaluationRunsResponseSchema>

export const OptimizationTrialObservationSchema = v.pipe(
  v.object({
    observation_type: v.optional(v.union([v.string(), v.null()])),
    score: v.optional(v.union([v.number(), v.null()])),
    metadata: v.optional(v.record(v.string(), JsonValueSchema), {}),
    run: EvaluationRunV2ResponseSchema,
  }),
  v.metadata({ ref: 'OptimizationTrialObservation' }),
)

export type OptimizationTrialObservation = v.InferOutput<typeof OptimizationTrialObservationSchema>

export const OptimizationTrialWithObservationsSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    optimization_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    algorithm_trial_key: v.string(),
    status: v.string(),
    parent_trial_id: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
    hypothesis: v.optional(v.union([v.string(), v.null()])),
    resolution: v.optional(v.union([v.string(), v.null()])),
    metadata_: v.record(v.string(), JsonValueSchema),
    observations: v.optional(v.array(OptimizationTrialObservationSchema), []),
  }),
  v.metadata({ ref: 'OptimizationTrialWithObservations' }),
)

export type OptimizationTrialWithObservations = v.InferOutput<
  typeof OptimizationTrialWithObservationsSchema
>

export const PaginatedResultOptimizationTrialWithObservationsSchema = v.pipe(
  v.object({
    results: v.optional(v.array(OptimizationTrialWithObservationsSchema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultOptimizationTrialWithObservations' }),
)

export type PaginatedResultOptimizationTrialWithObservations = v.InferOutput<
  typeof PaginatedResultOptimizationTrialWithObservationsSchema
>

export const ListOptimizationTrialsResponseSchema = v.pipe(
  v.object({ trials: PaginatedResultOptimizationTrialWithObservationsSchema }),
  v.metadata({ ref: 'ListOptimizationTrialsResponse' }),
)

export type ListOptimizationTrialsResponse = v.InferOutput<
  typeof ListOptimizationTrialsResponseSchema
>

export const OptimizationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    creator_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_type: v.optional(PrincipalTypeSchema, 'user'),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    evaluation_id: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
    name: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    steer: v.optional(v.union([v.string(), v.null()])),
    tags: v.optional(v.array(v.string()), []),
    algorithm: v.string(),
    status: v.string(),
    source: v.string(),
    workflow_execution_id: v.optional(v.union([v.string(), v.null()])),
    workflow_run_id: v.optional(v.union([v.string(), v.null()])),
    objective_spec: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
    config: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
    outcome: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
  }),
  v.metadata({ ref: 'Optimization' }),
)

export type Optimization = v.InferOutput<typeof OptimizationSchema>

export const PaginatedResultOptimizationSchema = v.pipe(
  v.object({
    results: v.optional(v.array(OptimizationSchema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultOptimization' }),
)

export type PaginatedResultOptimization = v.InferOutput<typeof PaginatedResultOptimizationSchema>

export const ListOptimizationsResponseSchema = v.pipe(
  v.object({ optimizations: PaginatedResultOptimizationSchema }),
  v.metadata({ ref: 'ListOptimizationsResponse' }),
)

export type ListOptimizationsResponse = v.InferOutput<typeof ListOptimizationsResponseSchema>

export const ScorerSummarySchema = v.pipe(
  v.object({
    slug: v.string(),
    name: v.string(),
    description: v.union([v.string(), v.null()]),
    kind: ScorerKindSchema,
    is_ootb: v.boolean(),
    creator_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_type: v.optional(PrincipalTypeSchema, 'user'),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'ScorerSummary' }),
)

export type ScorerSummary = v.InferOutput<typeof ScorerSummarySchema>

export const PaginatedResultScorerSummarySchema = v.pipe(
  v.object({
    results: v.optional(v.array(ScorerSummarySchema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultScorerSummary' }),
)

export type PaginatedResultScorerSummary = v.InferOutput<typeof PaginatedResultScorerSummarySchema>

export const ListScorersResponseSchema = v.pipe(
  v.object({ scorers: PaginatedResultScorerSummarySchema }),
  v.metadata({ ref: 'ListScorersResponse' }),
)

export type ListScorersResponse = v.InferOutput<typeof ListScorersResponseSchema>

export const MetricDefinitionSchema = v.pipe(
  v.object({ measure: v.string(), aggregation: MetricAggregationSchema }),
  v.metadata({ ref: 'MetricDefinition' }),
)

export type MetricDefinition = v.InferOutput<typeof MetricDefinitionSchema>

export const ModerationDefinitionV1Schema = v.pipe(
  v.strictObject({
    model: v.optional(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      'mistral-moderation-latest',
    ),
    target_attributes: v.optional(v.pipe(v.array(v.string()), v.minLength(1)), [
      'gen_ai.input.messages',
      'gen_ai.output.messages',
    ]),
  }),
  v.metadata({ ref: 'ModerationDefinitionV1' }),
)

export type ModerationDefinitionV1 = v.InferOutput<typeof ModerationDefinitionV1Schema>

export const ObservabilityErrorCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ObservabilityErrorCode' }),
)

export type ObservabilityErrorCode = v.InferOutput<typeof ObservabilityErrorCodeSchema>

export const ObservabilityErrorDetailSchema = v.pipe(
  v.object({ message: v.string(), error_code: v.union([ObservabilityErrorCodeSchema, v.null()]) }),
  v.metadata({ ref: 'ObservabilityErrorDetail' }),
)

export type ObservabilityErrorDetail = v.InferOutput<typeof ObservabilityErrorDetailSchema>

export const ObservabilityErrorSchema = v.pipe(
  v.object({ detail: ObservabilityErrorDetailSchema }),
  v.metadata({ ref: 'ObservabilityError' }),
)

export type ObservabilityError = v.InferOutput<typeof ObservabilityErrorSchema>

export const OptimizationReferenceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    slug: v.string(),
    name: v.string(),
  }),
  v.metadata({ ref: 'OptimizationReference' }),
)

export type OptimizationReference = v.InferOutput<typeof OptimizationReferenceSchema>

export const OptimizationDetailSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    creator_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_type: v.optional(PrincipalTypeSchema, 'user'),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    evaluation_id: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
    name: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    steer: v.optional(v.union([v.string(), v.null()])),
    tags: v.optional(v.array(v.string()), []),
    algorithm: v.string(),
    status: v.string(),
    source: v.string(),
    workflow_execution_id: v.optional(v.union([v.string(), v.null()])),
    workflow_run_id: v.optional(v.union([v.string(), v.null()])),
    objective_spec: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
    config: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
    outcome: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
    evaluation: v.optional(v.union([OptimizationReferenceSchema, v.null()])),
    project: v.optional(v.union([OptimizationReferenceSchema, v.null()])),
  }),
  v.metadata({ ref: 'OptimizationDetail' }),
)

export type OptimizationDetail = v.InferOutput<typeof OptimizationDetailSchema>

export const OrderByClauseSchema = v.pipe(
  v.object({ field: v.string(), direction: v.optional(v.picklist(['asc', 'desc']), 'asc') }),
  v.metadata({ ref: 'OrderByClause' }),
)

export type OrderByClause = v.InferOutput<typeof OrderByClauseSchema>

export const PipelineConfigScopeSchema = v.pipe(
  v.picklist(['workspace', 'shared']),
  v.metadata({ ref: 'PipelineConfigScope' }),
)

export type PipelineConfigScope = v.InferOutput<typeof PipelineConfigScopeSchema>

export const PipelineKindSchema = v.pipe(
  v.picklist(['detection-v1', 'moderation-v1', 'judge-v1', 'export-v1']),
  v.metadata({ ref: 'PipelineKind' }),
)

export type PipelineKind = v.InferOutput<typeof PipelineKindSchema>

export const PipelineConfigDefinitionSchema = v.pipe(
  v.union([
    DetectionDefinitionV1Schema,
    ModerationDefinitionV1Schema,
    JudgeDefinitionV1Schema,
    ExportDefinitionV1Schema,
  ]),
  v.metadata({ ref: 'PipelineConfigDefinition' }),
)

export type PipelineConfigDefinition = v.InferOutput<typeof PipelineConfigDefinitionSchema>

export const PipelineConfigSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    scope: PipelineConfigScopeSchema,
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    slug: v.string(),
    pipeline_kind: PipelineKindSchema,
    selectors: v.array(PipelineConfigSelectorSchema),
    sampling: v.optional(v.union([PipelineConfigSamplingSchema, v.null()])),
    enabled: v.boolean(),
    definition: PipelineConfigDefinitionSchema,
    scorer_slug: v.optional(v.union([v.string(), v.null()])),
    scorer_version: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  }),
  v.metadata({ ref: 'PipelineConfig' }),
)

export type PipelineConfig = v.InferOutput<typeof PipelineConfigSchema>

export const PipelineSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      workspace_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
      slug: v.string(),
      description: v.union([v.string(), v.null()]),
      selectors: v.array(PipelineConfigSelectorSchema),
      enabled: v.boolean(),
      creator_id: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      pipeline_configs: v.array(PipelineConfigSchema),
    }),
    v.description('Pipeline response schema. Pipelines are hard-deleted — no deleted_at field.'),
  ),
  v.metadata({ ref: 'Pipeline' }),
)

export type Pipeline = v.InferOutput<typeof PipelineSchema>

export const PaginatedResultPipelineSchema = v.pipe(
  v.object({
    results: v.optional(v.array(PipelineSchema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultPipeline' }),
)

export type PaginatedResultPipeline = v.InferOutput<typeof PaginatedResultPipelineSchema>

export const PipelinesResponseSchema = v.pipe(
  v.object({ pipelines: PaginatedResultPipelineSchema }),
  v.metadata({ ref: 'PipelinesResponse' }),
)

export type PipelinesResponse = v.InferOutput<typeof PipelinesResponseSchema>

export const ProjectEvaluationSummarySchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
      slug: v.string(),
    }),
    v.description(
      "A lightweight evaluation reference embedded in the projects listing, so the client can render a\nproject's evaluations without firing one request per project.",
    ),
  ),
  v.metadata({ ref: 'ProjectEvaluationSummary' }),
)

export type ProjectEvaluationSummary = v.InferOutput<typeof ProjectEvaluationSummarySchema>

export const ProjectSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_type: v.optional(PrincipalTypeSchema, 'user'),
    name: v.string(),
    slug: v.string(),
    description: v.union([v.string(), v.null()]),
    is_favorite: v.optional(v.boolean(), false),
    evaluations: v.optional(v.array(ProjectEvaluationSummarySchema), []),
  }),
  v.metadata({ ref: 'Project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const PaginatedResultProjectSchema = v.pipe(
  v.object({
    results: v.optional(v.array(ProjectSchema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultProject' }),
)

export type PaginatedResultProject = v.InferOutput<typeof PaginatedResultProjectSchema>

export const ProjectsSchema = v.pipe(
  v.object({ projects: PaginatedResultProjectSchema }),
  v.metadata({ ref: 'Projects' }),
)

export type Projects = v.InferOutput<typeof ProjectsSchema>

export const RunStatisticsResponseSchema = v.pipe(
  v.object({
    run_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    statistics: v.record(v.string(), EvaluatorStatisticsSchema),
    goal_results: v.optional(v.record(v.string(), GoalResultSchema), {}),
    passed: v.optional(v.union([v.boolean(), v.null()])),
  }),
  v.metadata({ ref: 'RunStatisticsResponse' }),
)

export type RunStatisticsResponse = v.InferOutput<typeof RunStatisticsResponseSchema>

export const PaginatedResultEvaluationRunV2WithRefsResponseSchema = v.pipe(
  v.object({
    results: v.optional(v.array(EvaluationRunV2WithRefsResponseSchema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultEvaluationRunV2WithRefsResponse' }),
)

export type PaginatedResultEvaluationRunV2WithRefsResponse = v.InferOutput<
  typeof PaginatedResultEvaluationRunV2WithRefsResponseSchema
>

export const SearchAllEvaluationRunsResponseSchema = v.pipe(
  v.object({ runs: PaginatedResultEvaluationRunV2WithRefsResponseSchema }),
  v.metadata({ ref: 'SearchAllEvaluationRunsResponse' }),
)

export type SearchAllEvaluationRunsResponse = v.InferOutput<
  typeof SearchAllEvaluationRunsResponseSchema
>

export const SpanDatasetSourceNamespaceSchema = v.pipe(
  v.pipe(
    v.picklist(['span_attributes', 'resource_attributes']),
    v.description('Attribute maps that may supply dataset payload values.'),
  ),
  v.metadata({ ref: 'SpanDatasetSourceNamespace' }),
)

export type SpanDatasetSourceNamespace = v.InferOutput<typeof SpanDatasetSourceNamespaceSchema>

export const SpanDatasetSourceReferenceSchema = v.pipe(
  v.object({
    namespace: SpanDatasetSourceNamespaceSchema,
    key: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Literal attribute dictionary key; dots do not denote a nested path.'),
    ),
  }),
  v.metadata({ ref: 'SpanDatasetSourceReference' }),
)

export type SpanDatasetSourceReference = v.InferOutput<typeof SpanDatasetSourceReferenceSchema>

export const SpanDatasetMappingSchema = v.pipe(
  v.object({
    target_field: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Literal top-level key to create in the dataset record payload.'),
    ),
    source_field: SpanDatasetSourceReferenceSchema,
  }),
  v.metadata({ ref: 'SpanDatasetMapping' }),
)

export type SpanDatasetMapping = v.InferOutput<typeof SpanDatasetMappingSchema>

export const SpanDatasetMappingContractSchema = v.pipe(
  v.pipe(
    v.object({ version: v.literal(1), mappings: v.array(SpanDatasetMappingSchema) }),
    v.description(
      'Mapping rules applied independently to every requested telemetry span.\n\nVersion 1 mappings are optional per span: a missing, null, blank-string, or empty-array\nsource omits the target key. JSON object and array strings become structured values;\nscalar-looking and malformed JSON strings remain strings.',
    ),
  ),
  v.metadata({ ref: 'SpanDatasetMappingContract' }),
)

export type SpanDatasetMappingContract = v.InferOutput<typeof SpanDatasetMappingContractSchema>

export const TelemetrySpanReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      trace_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
      span_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)),
    }),
    v.description('Immutable provenance used to identify a telemetry span.'),
  ),
  v.metadata({ ref: 'TelemetrySpanReference' }),
)

export type TelemetrySpanReference = v.InferOutput<typeof TelemetrySpanReferenceSchema>

export const TimeDimensionSchema = v.pipe(
  v.object({ granularity: v.optional(GranularitySchema, 'auto') }),
  v.metadata({ ref: 'TimeDimension' }),
)

export type TimeDimension = v.InferOutput<typeof TimeDimensionSchema>

export const UpdatePipelineRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      description: v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()]),
      selectors: v.pipe(v.array(PipelineConfigSelectorSchema), v.minLength(1)),
      definitions: v.pipe(v.array(LlmJudgeReferenceSchema), v.minLength(1)),
      enabled: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'UpdatePipelineRequest' }),
)

export type UpdatePipelineRequest = v.InferOutput<typeof UpdatePipelineRequestSchema>

export const AnnotationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audience: v.union([v.array(v.picklist(['user', 'assistant'])), v.null()]),
        priority: v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
        lastModified: v.union([v.string(), v.null()]),
      }),
    ),
    v.description(
      'Optional annotations the client can use to inform how objects are used or displayed.',
    ),
  ),
  v.metadata({ ref: 'Annotations' }),
)

export type Annotations = v.InferOutput<typeof AnnotationsSchema>

export const AudioContentSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('audio'), 'audio'),
      data: v.string(),
      mimeType: v.string(),
      annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
      _meta: v.optional(v.union([v.any(), v.null()])),
    }),
    v.description('Audio provided to or from an LLM.'),
  ),
  v.metadata({ ref: 'AudioContent' }),
)

export type AudioContent = v.InferOutput<typeof AudioContentSchema>

export const AuthDataSchema = v.pipe(
  v.object({
    client_id: v.string(),
    client_secret: v.optional(
      v.union([v.pipe(v.string(), v.metadata({ writeOnly: true })), v.null()]),
    ),
    client_scopes: v.optional(v.union([v.array(v.string()), v.null()])),
  }),
  v.metadata({ ref: 'AuthData' }),
)

export type AuthData = v.InferOutput<typeof AuthDataSchema>

export const AuthStatusSchema = v.pipe(
  v.picklist(['valid', 'invalid', 'error']),
  v.metadata({ ref: 'AuthStatus' }),
)

export type AuthStatus = v.InferOutput<typeof AuthStatusSchema>

export const AuthUrlResponseSchema = v.pipe(
  v.object({ auth_url: v.string(), ttl: v.pipe(v.number(), v.integer()) }),
  v.metadata({ ref: 'AuthUrlResponse' }),
)

export type AuthUrlResponse = v.InferOutput<typeof AuthUrlResponseSchema>

export const AuthenticationTypeSchema = v.pipe(
  v.picklist(['oauth2', 'bearer', 'none', 'github_app', 'slack_app']),
  v.metadata({ ref: 'AuthenticationType' }),
)

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const ConsumerTypeSchema = v.pipe(
  v.picklist(['user', 'org', 'workspace', 'system']),
  v.metadata({ ref: 'ConsumerType' }),
)

export type ConsumerType = v.InferOutput<typeof ConsumerTypeSchema>

export const HTTPStatusSchema = v.pipe(
  v.pipe(
    v.union([
      v.literal(100),
      v.literal(101),
      v.literal(102),
      v.literal(103),
      v.literal(200),
      v.literal(201),
      v.literal(202),
      v.literal(203),
      v.literal(204),
      v.literal(205),
      v.literal(206),
      v.literal(207),
      v.literal(208),
      v.literal(226),
      v.literal(300),
      v.literal(301),
      v.literal(302),
      v.literal(303),
      v.literal(304),
      v.literal(305),
      v.literal(307),
      v.literal(308),
      v.literal(400),
      v.literal(401),
      v.literal(402),
      v.literal(403),
      v.literal(404),
      v.literal(405),
      v.literal(406),
      v.literal(407),
      v.literal(408),
      v.literal(409),
      v.literal(410),
      v.literal(411),
      v.literal(412),
      v.literal(413),
      v.literal(414),
      v.literal(415),
      v.literal(416),
      v.literal(417),
      v.literal(418),
      v.literal(421),
      v.literal(422),
      v.literal(423),
      v.literal(424),
      v.literal(425),
      v.literal(426),
      v.literal(428),
      v.literal(429),
      v.literal(431),
      v.literal(451),
      v.literal(500),
      v.literal(501),
      v.literal(502),
      v.literal(503),
      v.literal(504),
      v.literal(505),
      v.literal(506),
      v.literal(507),
      v.literal(508),
      v.literal(510),
      v.literal(511),
    ]),
    v.description(
      'HTTP status codes and reason phrases\n\nStatus codes from the following RFCs are all observed:\n\n    * RFC 7231: Hypertext Transfer Protocol (HTTP/1.1), obsoletes 2616\n    * RFC 6585: Additional HTTP Status Codes\n    * RFC 3229: Delta encoding in HTTP\n    * RFC 4918: HTTP Extensions for WebDAV, obsoletes 2518\n    * RFC 5842: Binding Extensions to WebDAV\n    * RFC 7238: Permanent Redirect\n    * RFC 2295: Transparent Content Negotiation in HTTP\n    * RFC 2774: An HTTP Extension Framework\n    * RFC 7725: An HTTP Status Code to Report Legal Obstacles\n    * RFC 7540: Hypertext Transfer Protocol Version 2 (HTTP/2)\n    * RFC 2324: Hyper Text Coffee Pot Control Protocol (HTCPCP/1.0)\n    * RFC 8297: An HTTP Status Code for Indicating Hints\n    * RFC 8470: Using Early Data in HTTP',
    ),
  ),
  v.metadata({ ref: 'HTTPStatus' }),
)

export type HTTPStatus = v.InferOutput<typeof HTTPStatusSchema>

export const CredentialsStatusErrorReasonSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'CredentialsStatusErrorReason' }),
)

export type CredentialsStatusErrorReason = v.InferOutput<typeof CredentialsStatusErrorReasonSchema>

export const CredentialsStatusSchema = v.pipe(
  v.object({
    status_type: AuthStatusSchema,
    last_checked_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    error_http_code: v.optional(v.union([HTTPStatusSchema, v.null()])),
    error_message: v.optional(v.union([CredentialsStatusErrorReasonSchema, v.null()])),
  }),
  v.metadata({ ref: 'CredentialsStatus' }),
)

export type CredentialsStatus = v.InferOutput<typeof CredentialsStatusSchema>

export const AuthenticationConfigurationSchema = v.pipe(
  v.object({
    name: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    authentication_type: AuthenticationTypeSchema,
    scope: ConsumerTypeSchema,
    status: v.optional(v.union([CredentialsStatusSchema, v.null()])),
    is_default: v.optional(v.boolean(), false),
    creator_id: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'AuthenticationConfiguration' }),
)

export type AuthenticationConfiguration = v.InferOutput<typeof AuthenticationConfigurationSchema>

export const ConnectorAuthenticationHeaderSchema = v.pipe(
  v.object({
    name: v.string(),
    is_required: v.optional(v.boolean(), true),
    is_secret: v.optional(v.boolean(), true),
  }),
  v.metadata({ ref: 'ConnectorAuthenticationHeader' }),
)

export type ConnectorAuthenticationHeader = v.InferOutput<
  typeof ConnectorAuthenticationHeaderSchema
>

export const GlobalHeaderValueSchema = v.pipe(
  v.pipe(
    v.object({ is_secret: v.optional(v.boolean(), true), value: v.string() }),
    v.description(
      'Value of a connector-wide header. ``value`` is plaintext in memory so create\nround-trips and encryption-at-rest keep the real value; secrets are redacted only\non JSON serialization (API responses).',
    ),
  ),
  v.metadata({ ref: 'GlobalHeaderValue' }),
)

export type GlobalHeaderValue = v.InferOutput<typeof GlobalHeaderValueSchema>

export const Oauth2MetadataSecretsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        client_id: v.union([v.string(), v.null()]),
        client_secret: v.union([v.pipe(v.string(), v.metadata({ writeOnly: true })), v.null()]),
        client_id_issued_at: v.union([v.pipe(v.number(), v.integer()), v.null()]),
        client_secret_expires_at: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      }),
    ),
    v.description(
      "OAuth2 client credentials stored alongside a connector's authentication method.\n\nUsed by OAuth2 and Slack App auth types for token exchange and refresh flows.\nContains the client credentials obtained during OAuth2 Dynamic Client Registration\nor provided at connector creation time.",
    ),
  ),
  v.metadata({ ref: 'Oauth2MetadataSecrets' }),
)

export type Oauth2MetadataSecrets = v.InferOutput<typeof Oauth2MetadataSecretsSchema>

export const OAuthMetadataSourceSchema = v.pipe(
  v.pipe(
    v.picklist(['autodiscovery', 'provided']),
    v.description("How a connector's OAuth server metadata was obtained."),
  ),
  v.metadata({ ref: 'OAuthMetadataSource' }),
)

export type OAuthMetadataSource = v.InferOutput<typeof OAuthMetadataSourceSchema>

export const ExtendedOAuthServerMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      issuer: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
      authorization_endpoint: v.optional(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()]),
      ),
      token_endpoint: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
      registration_endpoint: v.optional(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()]),
      ),
      scopes_supported: v.optional(v.union([v.array(v.string()), v.null()])),
      response_types_supported: v.optional(v.array(v.string()), ['code']),
      response_modes_supported: v.optional(v.union([v.array(v.string()), v.null()])),
      grant_types_supported: v.optional(v.union([v.array(v.string()), v.null()])),
      token_endpoint_auth_methods_supported: v.optional(v.union([v.array(v.string()), v.null()])),
      token_endpoint_auth_signing_alg_values_supported: v.optional(
        v.union([v.array(v.string()), v.null()]),
      ),
      service_documentation: v.optional(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()]),
      ),
      ui_locales_supported: v.optional(v.union([v.array(v.string()), v.null()])),
      op_policy_uri: v.optional(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()]),
      ),
      op_tos_uri: v.optional(v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()])),
      revocation_endpoint: v.optional(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()]),
      ),
      revocation_endpoint_auth_methods_supported: v.optional(
        v.union([v.array(v.string()), v.null()]),
      ),
      revocation_endpoint_auth_signing_alg_values_supported: v.optional(
        v.union([v.array(v.string()), v.null()]),
      ),
      introspection_endpoint: v.optional(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()]),
      ),
      introspection_endpoint_auth_methods_supported: v.optional(
        v.union([v.array(v.string()), v.null()]),
      ),
      introspection_endpoint_auth_signing_alg_values_supported: v.optional(
        v.union([v.array(v.string()), v.null()]),
      ),
      code_challenge_methods_supported: v.optional(v.union([v.array(v.string()), v.null()])),
      client_id_metadata_document_supported: v.optional(v.union([v.boolean(), v.null()])),
      authorization_response_iss_parameter_supported: v.optional(v.union([v.boolean(), v.null()])),
      authorization_grant_profiles_supported: v.optional(v.union([v.array(v.string()), v.null()])),
      x_source: v.optional(v.union([OAuthMetadataSourceSchema, v.null()])),
      x_resource_url: v.optional(v.union([v.string(), v.null()])),
      x_scope: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description(
      'Custom superset of RFC 8414 OAuth 2.0 Authorization Server Metadata.\n\nStored at connector creation time (provided for HTTP connectors, discovered via .well-known for MCP).\nMirrors the shape of .well-known/oauth-authorization-server responses.',
    ),
  ),
  v.metadata({ ref: 'ExtendedOAuthServerMetadata' }),
)

export type ExtendedOAuthServerMetadata = v.InferOutput<typeof ExtendedOAuthServerMetadataSchema>

export const AuthenticationMethodCreateOrUpdateRequestSchema = v.pipe(
  v.object({
    method_type: v.pipe(
      AuthenticationTypeSchema,
      v.description('The type of authentication method (e.g. oauth2, bearer, none).'),
    ),
    headers: v.optional(
      v.pipe(
        v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()]),
        v.description('Set of headers to connect to the connector'),
      ),
    ),
    global_headers: v.pipe(
      v.optional(v.record(v.string(), GlobalHeaderValueSchema), {}),
      v.description(
        'Connector-wide headers keyed by header name, applied to every credential. Secret values are encrypted at rest and never returned in clear.',
      ),
    ),
    oauth2_metadata_secrets: v.optional(
      v.pipe(
        v.union([Oauth2MetadataSecretsSchema, v.null()]),
        v.description('New OAuth2 client credentials (client_id and client_secret).'),
      ),
    ),
    oauth2_server_metadata: v.optional(
      v.pipe(
        v.union([ExtendedOAuthServerMetadataSchema, v.null()]),
        v.description('New OAuth2 authorization server metadata.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AuthenticationMethodCreateOrUpdateRequest' }),
)

export type AuthenticationMethodCreateOrUpdateRequest = v.InferOutput<
  typeof AuthenticationMethodCreateOrUpdateRequestSchema
>

export const BearerAuthMethodSchema = v.pipe(
  v.strictObject({
    method_type: v.optional(v.literal('bearer'), 'bearer'),
    headers: v.optional(
      v.pipe(
        v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()]),
        v.description('Optional additional headers sent with requests.'),
      ),
    ),
  }),
  v.metadata({ ref: 'BearerAuthMethod' }),
)

export type BearerAuthMethod = v.InferOutput<typeof BearerAuthMethodSchema>

export const BlobResourceContentsSchema = v.pipe(
  v.pipe(
    v.object({
      uri: v.string(),
      mimeType: v.optional(v.union([v.string(), v.null()])),
      _meta: v.optional(v.union([v.any(), v.null()])),
      blob: v.string(),
    }),
    v.description('Binary contents of a resource.'),
  ),
  v.metadata({ ref: 'BlobResourceContents' }),
)

export type BlobResourceContents = v.InferOutput<typeof BlobResourceContentsSchema>

export const SamplingContextCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      "Capability for context inclusion during sampling.\n\nIndicates support for non-'none' values in the includeContext parameter.\nSOFT-DEPRECATED: New implementations should use tools parameter instead.",
    ),
  ),
  v.metadata({ ref: 'SamplingContextCapability' }),
)

export type SamplingContextCapability = v.InferOutput<typeof SamplingContextCapabilitySchema>

export const SamplingToolsCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Capability indicating support for tool calling during sampling.\n\nWhen present in ClientCapabilities.sampling, indicates that the client\nsupports the tools and toolChoice parameters in sampling requests.',
    ),
  ),
  v.metadata({ ref: 'SamplingToolsCapability' }),
)

export type SamplingToolsCapability = v.InferOutput<typeof SamplingToolsCapabilitySchema>

export const SamplingCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        context: v.union([SamplingContextCapabilitySchema, v.null()]),
        tools: v.union([SamplingToolsCapabilitySchema, v.null()]),
      }),
    ),
    v.description(
      'Sampling capability structure. Deprecated in 2026-07-28 (SEP-2577); shape unchanged.',
    ),
  ),
  v.metadata({ ref: 'SamplingCapability' }),
)

export type SamplingCapability = v.InferOutput<typeof SamplingCapabilitySchema>

export const FormElicitationCapabilitySchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Capability for form mode elicitation.')),
  v.metadata({ ref: 'FormElicitationCapability' }),
)

export type FormElicitationCapability = v.InferOutput<typeof FormElicitationCapabilitySchema>

export const UrlElicitationCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Capability for URL mode elicitation (2025-11-25+).'),
  ),
  v.metadata({ ref: 'UrlElicitationCapability' }),
)

export type UrlElicitationCapability = v.InferOutput<typeof UrlElicitationCapabilitySchema>

export const ElicitationCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        form: v.union([FormElicitationCapabilitySchema, v.null()]),
        url: v.union([UrlElicitationCapabilitySchema, v.null()]),
      }),
    ),
    v.description(
      'Capability for elicitation operations.\n\nClients must support at least one mode (form or url).',
    ),
  ),
  v.metadata({ ref: 'ElicitationCapability' }),
)

export type ElicitationCapability = v.InferOutput<typeof ElicitationCapabilitySchema>

export const RootsCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ listChanged: v.union([v.boolean(), v.null()]) })),
    v.description(
      'Capability for root operations.\n\nDeprecated in protocol 2026-07-28 (SEP-2577) but still carried there as an\nempty object (`list_changed` exists only through 2025-11-25).',
    ),
  ),
  v.metadata({ ref: 'RootsCapability' }),
)

export type RootsCapability = v.InferOutput<typeof RootsCapabilitySchema>

export const TasksListCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Capability for tasks listing operations (2025-11-25 only).'),
  ),
  v.metadata({ ref: 'TasksListCapability' }),
)

export type TasksListCapability = v.InferOutput<typeof TasksListCapabilitySchema>

export const TasksCancelCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Capability for tasks cancel operations (2025-11-25 only).'),
  ),
  v.metadata({ ref: 'TasksCancelCapability' }),
)

export type TasksCancelCapability = v.InferOutput<typeof TasksCancelCapabilitySchema>

export const TasksCreateMessageCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Capability for task-augmented sampling/createMessage requests (2025-11-25 only).',
    ),
  ),
  v.metadata({ ref: 'TasksCreateMessageCapability' }),
)

export type TasksCreateMessageCapability = v.InferOutput<typeof TasksCreateMessageCapabilitySchema>

export const TasksSamplingCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ createMessage: v.union([TasksCreateMessageCapabilitySchema, v.null()]) })),
    v.description('Capability for task-augmented sampling operations (2025-11-25 only).'),
  ),
  v.metadata({ ref: 'TasksSamplingCapability' }),
)

export type TasksSamplingCapability = v.InferOutput<typeof TasksSamplingCapabilitySchema>

export const TasksCreateElicitationCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Capability for task-augmented elicitation/create requests (2025-11-25 only).'),
  ),
  v.metadata({ ref: 'TasksCreateElicitationCapability' }),
)

export type TasksCreateElicitationCapability = v.InferOutput<
  typeof TasksCreateElicitationCapabilitySchema
>

export const TasksElicitationCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ create: v.union([TasksCreateElicitationCapabilitySchema, v.null()]) })),
    v.description('Capability for task-augmented elicitation operations (2025-11-25 only).'),
  ),
  v.metadata({ ref: 'TasksElicitationCapability' }),
)

export type TasksElicitationCapability = v.InferOutput<typeof TasksElicitationCapabilitySchema>

export const ClientTasksRequestsCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sampling: v.union([TasksSamplingCapabilitySchema, v.null()]),
        elicitation: v.union([TasksElicitationCapabilitySchema, v.null()]),
      }),
    ),
    v.description(
      'Specifies which request types the client can augment with tasks (2025-11-25 only).',
    ),
  ),
  v.metadata({ ref: 'ClientTasksRequestsCapability' }),
)

export type ClientTasksRequestsCapability = v.InferOutput<
  typeof ClientTasksRequestsCapabilitySchema
>

export const ClientTasksCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        list: v.union([TasksListCapabilitySchema, v.null()]),
        cancel: v.union([TasksCancelCapabilitySchema, v.null()]),
        requests: v.union([ClientTasksRequestsCapabilitySchema, v.null()]),
      }),
    ),
    v.description('Capability for client tasks operations (2025-11-25 only).'),
  ),
  v.metadata({ ref: 'ClientTasksCapability' }),
)

export type ClientTasksCapability = v.InferOutput<typeof ClientTasksCapabilitySchema>

export const ClientCapabilitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        experimental: v.union([v.record(v.string(), v.any()), v.null()]),
        sampling: v.union([SamplingCapabilitySchema, v.null()]),
        elicitation: v.union([ElicitationCapabilitySchema, v.null()]),
        roots: v.union([RootsCapabilitySchema, v.null()]),
        extensions: v.union([v.record(v.string(), v.any()), v.null()]),
        tasks: v.union([ClientTasksCapabilitySchema, v.null()]),
      }),
    ),
    v.description(
      'Capabilities a client may support.\n\nNot a closed set: any client can define additional capabilities. Sent once in\n`initialize` through 2025-11-25; per-request in `_meta` on 2026-07-28.',
    ),
  ),
  v.metadata({ ref: 'ClientCapabilities' }),
)

export type ClientCapabilities = v.InferOutput<typeof ClientCapabilitiesSchema>

export const CompletionsCapabilitySchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Capability for completions operations.')),
  v.metadata({ ref: 'CompletionsCapability' }),
)

export type CompletionsCapability = v.InferOutput<typeof CompletionsCapabilitySchema>

export const OAuth2ClientCredentialsInputSchema = v.pipe(
  v.strictObject({
    grant_type: v.literal('client_credentials'),
    client_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8192)),
    client_secret: v.optional(
      v.union([
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8192)),
          v.metadata({ writeOnly: true }),
        ),
        v.null(),
      ]),
    ),
    client_certificate: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)), v.null()]),
        v.description(
          'PEM X.509 certificate registered on the OAuth2 client, for private_key_jwt.',
        ),
      ),
    ),
    client_private_key: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
            v.metadata({ writeOnly: true }),
          ),
          v.null(),
        ]),
        v.description(
          'Unencrypted PEM RSA private key matching client_certificate, for private_key_jwt.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'OAuth2ClientCredentialsInput' }),
)

export type OAuth2ClientCredentialsInput = v.InferOutput<typeof OAuth2ClientCredentialsInputSchema>

export const ConnectionCredentialsInputSchema = v.pipe(
  v.partial(
    v.strictObject({
      oauth: v.union([OAuth2ClientCredentialsInputSchema, v.null()]),
      headers: v.union([v.record(v.string(), v.string()), v.null()]),
      query_params: v.union([v.record(v.string(), v.string()), v.null()]),
      bearer_token: v.union([v.string(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'ConnectionCredentialsInput' }),
)

export type ConnectionCredentialsInput = v.InferOutput<typeof ConnectionCredentialsInputSchema>

export const ToolPropertiesSchema = v.pipe(
  v.object({ read_only: v.union([v.boolean(), v.null()]) }),
  v.metadata({ ref: 'ToolProperties' }),
)

export type ToolProperties = v.InferOutput<typeof ToolPropertiesSchema>

type LogicalExpressionType = {
  type: 'and' | 'or'
  expressions: (string[] | LogicalExpressionType | v.InferOutput<typeof ToolPropertiesSchema>)[]
}

export const LogicalExpressionSchema: v.GenericSchema<LogicalExpressionType> = v.pipe(
  v.object({
    type: v.picklist(['and', 'or']),
    expressions: v.array(
      v.union([
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.lazy(() => LogicalExpressionSchema),
        ToolPropertiesSchema,
      ]),
    ),
  }),
  v.metadata({ ref: 'LogicalExpression' }),
)

export type LogicalExpression = v.InferOutput<typeof LogicalExpressionSchema>

export const ToolExecutionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      requires_confirmation: v.union([
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        LogicalExpressionSchema,
        ToolPropertiesSchema,
        v.null(),
      ]),
      skip_confirmation: v.union([
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        LogicalExpressionSchema,
        ToolPropertiesSchema,
        v.null(),
      ]),
      include: v.union([v.array(v.string()), v.null()]),
      exclude: v.union([v.array(v.string()), v.null()]),
    }),
  ),
  v.metadata({ ref: 'ToolExecutionConfiguration' }),
)

export type ToolExecutionConfiguration = v.InferOutput<typeof ToolExecutionConfigurationSchema>

export const ConnectionPreferenceSchema = v.pipe(
  v.object({
    tool_configuration: ToolExecutionConfigurationSchema,
    consumer_type: v.optional(v.union([ConsumerTypeSchema, v.null()])),
    http_proxy_enabled: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description(
          'Whether raw HTTP calls through this connector are allowed at this level. Only applies to HTTP connectors: null when the level has no opinion, always the case for other connectors. False at any level switches them off for this level and the ones below.',
        ),
      ),
    ),
    name: v.pipe(
      v.optional(v.string(), 'default'),
      v.description('Deprecated: always `default`, a connection holds a single preference.'),
      v.metadata({ deprecated: true }),
    ),
    is_default: v.pipe(
      v.optional(v.union([v.boolean(), v.null()]), true),
      v.description('Deprecated: always `true`.'),
      v.metadata({ deprecated: true }),
    ),
  }),
  v.metadata({ ref: 'ConnectionPreference' }),
)

export type ConnectionPreference = v.InferOutput<typeof ConnectionPreferenceSchema>

export const LoggingCapabilitySchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Capability for logging operations.')),
  v.metadata({ ref: 'LoggingCapability' }),
)

export type LoggingCapability = v.InferOutput<typeof LoggingCapabilitySchema>

export const PromptsCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ listChanged: v.union([v.boolean(), v.null()]) })),
    v.description('Capability for prompts operations.'),
  ),
  v.metadata({ ref: 'PromptsCapability' }),
)

export type PromptsCapability = v.InferOutput<typeof PromptsCapabilitySchema>

export const ResourcesCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        subscribe: v.union([v.boolean(), v.null()]),
        listChanged: v.union([v.boolean(), v.null()]),
      }),
    ),
    v.description('Capability for resources operations.'),
  ),
  v.metadata({ ref: 'ResourcesCapability' }),
)

export type ResourcesCapability = v.InferOutput<typeof ResourcesCapabilitySchema>

export const ToolsCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ listChanged: v.union([v.boolean(), v.null()]) })),
    v.description('Capability for tools operations.'),
  ),
  v.metadata({ ref: 'ToolsCapability' }),
)

export type ToolsCapability = v.InferOutput<typeof ToolsCapabilitySchema>

export const TasksCallCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Capability for task-augmented tools/call requests (2025-11-25 only).'),
  ),
  v.metadata({ ref: 'TasksCallCapability' }),
)

export type TasksCallCapability = v.InferOutput<typeof TasksCallCapabilitySchema>

export const TasksToolsCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ call: v.union([TasksCallCapabilitySchema, v.null()]) })),
    v.description('Capability for task-augmented tool operations (2025-11-25 only).'),
  ),
  v.metadata({ ref: 'TasksToolsCapability' }),
)

export type TasksToolsCapability = v.InferOutput<typeof TasksToolsCapabilitySchema>

export const ServerTasksRequestsCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ tools: v.union([TasksToolsCapabilitySchema, v.null()]) })),
    v.description(
      'Specifies which request types the server can augment with tasks (2025-11-25 only).',
    ),
  ),
  v.metadata({ ref: 'ServerTasksRequestsCapability' }),
)

export type ServerTasksRequestsCapability = v.InferOutput<
  typeof ServerTasksRequestsCapabilitySchema
>

export const ServerTasksCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        list: v.union([TasksListCapabilitySchema, v.null()]),
        cancel: v.union([TasksCancelCapabilitySchema, v.null()]),
        requests: v.union([ServerTasksRequestsCapabilitySchema, v.null()]),
      }),
    ),
    v.description('Capability for server tasks operations (2025-11-25 only).'),
  ),
  v.metadata({ ref: 'ServerTasksCapability' }),
)

export type ServerTasksCapability = v.InferOutput<typeof ServerTasksCapabilitySchema>

export const ServerCapabilitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        experimental: v.union([v.record(v.string(), v.any()), v.null()]),
        logging: v.union([LoggingCapabilitySchema, v.null()]),
        prompts: v.union([PromptsCapabilitySchema, v.null()]),
        resources: v.union([ResourcesCapabilitySchema, v.null()]),
        tools: v.union([ToolsCapabilitySchema, v.null()]),
        completions: v.union([CompletionsCapabilitySchema, v.null()]),
        extensions: v.union([v.record(v.string(), v.any()), v.null()]),
        tasks: v.union([ServerTasksCapabilitySchema, v.null()]),
      }),
    ),
    v.description('Capabilities that a server may support. Not a closed set.'),
  ),
  v.metadata({ ref: 'ServerCapabilities' }),
)

export type ServerCapabilities = v.InferOutput<typeof ServerCapabilitiesSchema>

export const MCPServerRepositorySchema = v.pipe(
  v.pipe(
    v.object({
      url: v.pipe(v.string(), v.description('Repository URL')),
      source: v.pipe(v.string(), v.description("Source identifier (e.g. 'github')")),
      subfolder: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Source repository information (SEP-2127).'),
  ),
  v.metadata({ ref: 'MCPServerRepository' }),
)

export type MCPServerRepository = v.InferOutput<typeof MCPServerRepositorySchema>

export const MCPServerIconSchema = v.pipe(
  v.pipe(
    v.object({
      src: v.string(),
      mimeType: v.optional(v.union([v.string(), v.null()])),
      sizes: v.optional(v.union([v.array(v.string()), v.null()])),
      theme: v.optional(v.union([v.picklist(['light', 'dark']), v.null()])),
    }),
    v.description('An optionally-sized icon for display in a user interface (2025-11-25+).'),
  ),
  v.metadata({ ref: 'MCPServerIcon' }),
)

export type MCPServerIcon = v.InferOutput<typeof MCPServerIconSchema>

export const MCPServerRemoteHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Header name')),
      description: v.pipe(v.string(), v.description('Human-readable description of the header')),
      isRequired: v.optional(v.union([v.boolean(), v.null()])),
      isSecret: v.optional(v.union([v.boolean(), v.null()])),
      default: v.optional(v.union([v.string(), v.null()])),
      choices: v.optional(v.union([v.array(v.string()), v.null()])),
    }),
    v.description('Header definition for a remote transport (SEP-2127).'),
  ),
  v.metadata({ ref: 'MCPServerRemoteHeader' }),
)

export type MCPServerRemoteHeader = v.InferOutput<typeof MCPServerRemoteHeaderSchema>

export const MCPServerAuthenticationRequirementSchema = v.pipe(
  v.pipe(
    v.object({
      required: v.pipe(v.boolean(), v.description('Whether authentication is mandatory')),
      schemes: v.pipe(
        v.optional(v.array(v.string()), []),
        v.description("Supported schemes (e.g. ['bearer', 'oauth2'])"),
      ),
    }),
    v.description('Authentication requirements for a remote transport (SEP-2127).'),
  ),
  v.metadata({ ref: 'MCPServerAuthenticationRequirement' }),
)

export type MCPServerAuthenticationRequirement = v.InferOutput<
  typeof MCPServerAuthenticationRequirementSchema
>

export const MCPServerRemoteSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(v.picklist(['streamable-http', 'sse']), v.description('Transport type')),
      url: v.pipe(v.string(), v.description('Transport endpoint URL')),
      supportedProtocolVersions: v.optional(v.union([v.array(v.string()), v.null()])),
      headers: v.optional(v.union([v.array(MCPServerRemoteHeaderSchema), v.null()])),
      authentication: v.optional(v.union([MCPServerAuthenticationRequirementSchema, v.null()])),
    }),
    v.description('Remote transport endpoint (SEP-2127).'),
  ),
  v.metadata({ ref: 'MCPServerRemote' }),
)

export type MCPServerRemote = v.InferOutput<typeof MCPServerRemoteSchema>

export const MCPResourceSchema = v.pipe(
  v.looseObject({
    name: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    uri: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    mimeType: v.optional(v.union([v.string(), v.null()])),
    size: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
    annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
    _meta: v.optional(v.union([v.any(), v.null()])),
  }),
  v.metadata({ ref: 'MCPResource' }),
)

export type MCPResource = v.InferOutput<typeof MCPResourceSchema>

export const ToolExecutionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        taskSupport: v.union([v.picklist(['forbidden', 'optional', 'required']), v.null()]),
      }),
    ),
    v.description('Execution-related properties for a tool (2025-11-25 only).'),
  ),
  v.metadata({ ref: 'ToolExecution' }),
)

export type ToolExecution = v.InferOutput<typeof ToolExecutionSchema>

export const ToolAnnotationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        title: v.union([v.string(), v.null()]),
        readOnlyHint: v.union([v.boolean(), v.null()]),
        destructiveHint: v.union([v.boolean(), v.null()]),
        idempotentHint: v.union([v.boolean(), v.null()]),
        openWorldHint: v.union([v.boolean(), v.null()]),
      }),
    ),
    v.description(
      'Additional properties describing a Tool to clients.\n\nNOTE: all properties in ToolAnnotations are **hints**.\nThey are not guaranteed to provide a faithful description of\ntool behavior (including descriptive properties like `title`).\n\nClients should never make tool use decisions based on ToolAnnotations\nreceived from untrusted servers.',
    ),
  ),
  v.metadata({ ref: 'ToolAnnotations' }),
)

export type ToolAnnotations = v.InferOutput<typeof ToolAnnotationsSchema>

export const MCPUIToolMetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        resourceUri: v.union([v.string(), v.null()]),
        visibility: v.union([v.array(v.picklist(['model', 'app'])), v.null()]),
      }),
    ),
    v.description('UI metadata for tools that reference UI resources.'),
  ),
  v.metadata({ ref: 'MCPUIToolMeta' }),
)

export type MCPUIToolMeta = v.InferOutput<typeof MCPUIToolMetaSchema>

export const MCPSupportedLanguageSchema = v.pipe(
  v.picklist(['en', 'fr', 'de', 'es', 'pl', 'it', 'ar', 'pt-BR', 'nl', 'uk', 'ko']),
  v.metadata({ ref: 'MCPSupportedLanguage' }),
)

export type MCPSupportedLanguage = v.InferOutput<typeof MCPSupportedLanguageSchema>

export const TurbineToolLocaleSchema = v.pipe(
  v.partial(
    v.object({
      name: v.union([v.record(v.string(), v.string()), v.null()]),
      description: v.union([v.record(v.string(), v.string()), v.null()]),
      usage_sentence: v.union([v.record(v.string(), v.string()), v.null()]),
      working_description: v.union([v.record(v.string(), v.string()), v.null()]),
      done_description: v.union([v.record(v.string(), v.string()), v.null()]),
    }),
  ),
  v.metadata({ ref: 'TurbineToolLocale' }),
)

export type TurbineToolLocale = v.InferOutput<typeof TurbineToolLocaleSchema>

export const ToolTypeSchema = v.pipe(
  v.picklist(['rag', 'image', 'code', 'event']),
  v.metadata({ ref: 'ToolType' }),
)

export type ToolType = v.InferOutput<typeof ToolTypeSchema>

export const TurbineToolMetaSchema = v.pipe(
  v.partial(
    v.object({
      locale: v.union([TurbineToolLocaleSchema, v.null()]),
      tool_type: v.union([ToolTypeSchema, v.null()]),
      timeout: v.union([v.number(), v.null()]),
      private_execution: v.union([v.boolean(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'TurbineToolMeta' }),
)

export type TurbineToolMeta = v.InferOutput<typeof TurbineToolMetaSchema>

export const MCPToolMetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        ui: v.union([MCPUIToolMetaSchema, v.null()]),
        'ai.mistral/turbine': v.union([TurbineToolMetaSchema, v.null()]),
      }),
    ),
    v.description(
      'Typed _meta for MCP tools.\n\nOnly the \'ui\' field is typed. Other fields are allowed via extra="allow".',
    ),
  ),
  v.metadata({ ref: 'MCPToolMeta' }),
)

export type MCPToolMeta = v.InferOutput<typeof MCPToolMetaSchema>

export const MCPServerCardToolSchema = v.pipe(
  v.looseObject({
    name: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
    inputSchema: v.any(),
    execution: v.optional(v.union([ToolExecutionSchema, v.null()])),
    outputSchema: v.optional(v.union([v.any(), v.null()])),
    icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
    annotations: v.optional(v.union([ToolAnnotationsSchema, v.null()])),
    _meta: v.optional(v.union([MCPToolMetaSchema, v.null()])),
  }),
  v.metadata({ ref: 'MCPServerCardTool' }),
)

export type MCPServerCardTool = v.InferOutput<typeof MCPServerCardToolSchema>

export const PromptArgumentSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      title: v.optional(v.union([v.string(), v.null()])),
      description: v.optional(v.union([v.string(), v.null()])),
      required: v.optional(v.union([v.boolean(), v.null()])),
    }),
    v.description('Describes an argument that a prompt can accept.'),
  ),
  v.metadata({ ref: 'PromptArgument' }),
)

export type PromptArgument = v.InferOutput<typeof PromptArgumentSchema>

export const MCPPromptSchema = v.pipe(
  v.looseObject({
    name: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
    arguments: v.optional(v.union([v.array(PromptArgumentSchema), v.null()])),
    icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
    _meta: v.optional(v.union([v.any(), v.null()])),
  }),
  v.metadata({ ref: 'MCPPrompt' }),
)

export type MCPPrompt = v.InferOutput<typeof MCPPromptSchema>

export const ServerLocaleSchema = v.pipe(
  v.partial(
    v.object({
      name: v.union([v.record(v.string(), v.string()), v.null()]),
      description: v.union([v.record(v.string(), v.string()), v.null()]),
      usage_sentence: v.union([v.record(v.string(), v.string()), v.null()]),
      working_description: v.union([v.record(v.string(), v.string()), v.null()]),
      done_description: v.union([v.record(v.string(), v.string()), v.null()]),
    }),
  ),
  v.metadata({ ref: 'ServerLocale' }),
)

export type ServerLocale = v.InferOutput<typeof ServerLocaleSchema>

export const TurbineMetaSchema = v.pipe(
  v.partial(
    v.object({
      system_prompt_name: v.union([v.string(), v.null()]),
      locale: v.union([ServerLocaleSchema, v.null()]),
    }),
  ),
  v.metadata({ ref: 'TurbineMeta' }),
)

export type TurbineMeta = v.InferOutput<typeof TurbineMetaSchema>

export const MCPServerCardMetaSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ 'ai.mistral/turbine': v.union([TurbineMetaSchema, v.null()]) })),
    v.description(
      'Typed _meta for MCP server cards.\n\nOnly the \'turbine\' field is typed. Other fields are allowed via extra="allow".',
    ),
  ),
  v.metadata({ ref: 'MCPServerCardMeta' }),
)

export type MCPServerCardMeta = v.InferOutput<typeof MCPServerCardMetaSchema>

export const MCPServerCardSchema = v.pipe(
  v.looseObject({
    $schema: v.pipe(
      v.optional(
        v.union([v.string(), v.null()]),
        'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
      ),
      v.description('URL to the JSON schema definition'),
    ),
    name: v.pipe(
      v.string(),
      v.description('Server identifier in reverse-DNS format with exactly one /'),
    ),
    version: v.pipe(v.string(), v.description('Server version (semantic versioning preferred)')),
    capabilities: v.optional(ServerCapabilitiesSchema),
    title: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
    websiteUrl: v.optional(v.union([v.string(), v.null()])),
    repository: v.optional(v.union([MCPServerRepositorySchema, v.null()])),
    icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
    remotes: v.optional(v.union([v.array(MCPServerRemoteSchema), v.null()])),
    requires: v.optional(v.union([ClientCapabilitiesSchema, v.null()])),
    resources: v.optional(v.union([v.literal('dynamic'), v.array(MCPResourceSchema), v.null()])),
    tools: v.optional(v.union([v.literal('dynamic'), v.array(MCPServerCardToolSchema), v.null()])),
    prompts: v.optional(v.union([v.literal('dynamic'), v.array(MCPPromptSchema), v.null()])),
    _meta: v.optional(v.union([MCPServerCardMetaSchema, v.null()])),
  }),
  v.metadata({ ref: 'MCPServerCard' }),
)

export type MCPServerCard = v.InferOutput<typeof MCPServerCardSchema>

export const ResourceVisibilitySchema = v.pipe(
  v.picklist(['shared_global', 'shared_org', 'shared_workspace', 'private']),
  v.metadata({ ref: 'ResourceVisibility' }),
)

export type ResourceVisibility = v.InferOutput<typeof ResourceVisibilitySchema>

export const ConnectorSupportedLanguageSchema = v.pipe(
  v.picklist(['en', 'fr', 'ar', 'es', 'de', 'pl', 'pt-BR', 'it', 'nl', 'uk', 'ko']),
  v.metadata({ ref: 'ConnectorSupportedLanguage' }),
)

export type ConnectorSupportedLanguage = v.InferOutput<typeof ConnectorSupportedLanguageSchema>

export const ConnectorLocaleSchema = v.pipe(
  v.object({
    name: v.record(v.string(), v.string()),
    description: v.record(v.string(), v.string()),
    usage_sentence: v.record(v.string(), v.string()),
  }),
  v.metadata({ ref: 'ConnectorLocale' }),
)

export type ConnectorLocale = v.InferOutput<typeof ConnectorLocaleSchema>

export const OAuth2GrantTypeSchema = v.pipe(
  v.picklist(['authorization_code', 'client_credentials']),
  v.metadata({ ref: 'OAuth2GrantType' }),
)

export type OAuth2GrantType = v.InferOutput<typeof OAuth2GrantTypeSchema>

export const OAuth2TokenEndpointAuthMethodSchema = v.pipe(
  v.picklist(['client_secret_post', 'client_secret_basic', 'private_key_jwt']),
  v.metadata({ ref: 'OAuth2TokenEndpointAuthMethod' }),
)

export type OAuth2TokenEndpointAuthMethod = v.InferOutput<
  typeof OAuth2TokenEndpointAuthMethodSchema
>

export const PublicAuthenticationMethodSchema = v.pipe(
  v.pipe(
    v.object({
      method_type: AuthenticationTypeSchema,
      headers: v.optional(v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()])),
      global_headers: v.optional(v.record(v.string(), GlobalHeaderValueSchema), {}),
      has_default_credentials: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Deprecated: we removed the concept of connector level default credentials. Always false.',
        ),
        v.metadata({ deprecated: true }),
      ),
      grant_type: v.optional(v.union([OAuth2GrantTypeSchema, v.null()])),
      token_endpoint_auth_method: v.optional(
        v.union([OAuth2TokenEndpointAuthMethodSchema, v.null()]),
      ),
      oauth2_server_metadata: v.optional(v.union([ExtendedOAuthServerMetadataSchema, v.null()])),
    }),
    v.description('Public view of an authentication method, without secrets.'),
  ),
  v.metadata({ ref: 'PublicAuthenticationMethod' }),
)

export type PublicAuthenticationMethod = v.InferOutput<typeof PublicAuthenticationMethodSchema>

export const ConnectorToolLocaleSchema = v.pipe(
  v.object({
    name: v.record(v.string(), v.string()),
    description: v.record(v.string(), v.string()),
    usage_sentence: v.record(v.string(), v.string()),
  }),
  v.metadata({ ref: 'ConnectorToolLocale' }),
)

export type ConnectorToolLocale = v.InferOutput<typeof ConnectorToolLocaleSchema>

export const ExecutionConfigSchema = v.pipe(
  v.pipe(
    v.looseObject({ type: v.string() }),
    v.description(
      'Not typed since mcp config can changed / not stable\nwe allow all extra fields and this is a dict\nTODO: once mcp is stable, we need to type this',
    ),
  ),
  v.metadata({ ref: 'ExecutionConfig' }),
)

export type ExecutionConfig = v.InferOutput<typeof ExecutionConfigSchema>

export const ConnectorToolSchema = v.pipe(
  v.object({
    id: v.string(),
    name: v.string(),
    description: v.string(),
    system_prompt: v.optional(v.union([v.string(), v.null()])),
    locale: v.optional(v.union([ConnectorToolLocaleSchema, v.null()])),
    jsonschema: v.optional(v.union([v.any(), v.null()])),
    execution_config: v.union([ExecutionConfigSchema, v.null()]),
    visibility: ResourceVisibilitySchema,
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    modified_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    active: v.optional(v.union([v.boolean(), v.null()])),
  }),
  v.metadata({ ref: 'ConnectorTool' }),
)

export type ConnectorTool = v.InferOutput<typeof ConnectorToolSchema>

export const MCPConnectorSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    description: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    modified_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    server: v.optional(v.union([v.string(), v.null()])),
    icon_url: v.optional(v.union([v.string(), v.null()])),
    server_card: v.optional(v.union([MCPServerCardSchema, v.null()])),
    owner_id: v.optional(v.union([v.string(), v.null()])),
    owner_type: ConsumerTypeSchema,
    visibility: ResourceVisibilitySchema,
    creator_id: v.optional(v.union([v.string(), v.null()])),
    locale: v.optional(v.union([ConnectorLocaleSchema, v.null()])),
    system_prompt: v.optional(v.union([v.string(), v.null()])),
    supported_auth_methods: v.optional(
      v.union([v.array(PublicAuthenticationMethodSchema), v.null()]),
    ),
    connection_preferences: v.optional(v.union([v.array(ConnectionPreferenceSchema), v.null()])),
    connection_credentials: v.optional(
      v.union([v.array(AuthenticationConfigurationSchema), v.null()]),
    ),
    blocked_by: v.optional(v.array(ConsumerTypeSchema), []),
    private_tool_execution: v.boolean(),
    supports_mcp: v.pipe(
      v.boolean(),
      v.description('Whether this connector exposes an MCP-compatible tool interface.'),
    ),
    mistral: v.optional(v.boolean(), false),
    is_authenticated: v.optional(v.union([v.boolean(), v.null()])),
    tools: v.optional(v.union([v.array(ConnectorToolSchema), v.null()])),
    protocol: v.literal('mcp'),
  }),
  v.metadata({ ref: 'MCPConnector' }),
)

export type MCPConnector = v.InferOutput<typeof MCPConnectorSchema>

export const OpenApiUrlSourceSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('url'), 'url'),
    url: v.pipe(
      v.string(),
      v.description(
        'The URL the spec was downloaded from, without its userinfo, query string and fragment.',
      ),
    ),
  }),
  v.metadata({ ref: 'OpenApiUrlSource' }),
)

export type OpenApiUrlSource = v.InferOutput<typeof OpenApiUrlSourceSchema>

export const OpenApiFileSourceSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('file'), 'file'),
    filename: v.pipe(v.string(), v.description('The name of the uploaded file.')),
  }),
  v.metadata({ ref: 'OpenApiFileSource' }),
)

export type OpenApiFileSource = v.InferOutput<typeof OpenApiFileSourceSchema>

export const OpenApiSpecSourceSchema = v.pipe(
  v.union([
    v.intersect([OpenApiUrlSourceSchema, v.object({ type: v.literal('url') })]),
    v.intersect([OpenApiFileSourceSchema, v.object({ type: v.literal('file') })]),
  ]),
  v.metadata({ ref: 'OpenApiSpecSource' }),
)

export type OpenApiSpecSource = v.InferOutput<typeof OpenApiSpecSourceSchema>

export const ConnectorOpenApiSpecSchema = v.pipe(
  v.object({
    source: v.pipe(
      v.union([OpenApiSpecSourceSchema, v.null()]),
      v.description(
        'Where the spec came from. Null when unknown, e.g. a file uploaded without a name, or hidden, e.g. on Mistral connectors.',
      ),
    ),
  }),
  v.metadata({ ref: 'ConnectorOpenApiSpec' }),
)

export type ConnectorOpenApiSpec = v.InferOutput<typeof ConnectorOpenApiSpecSchema>

export const HTTPConnectorSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    description: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    modified_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    server: v.optional(v.union([v.string(), v.null()])),
    icon_url: v.optional(v.union([v.string(), v.null()])),
    server_card: v.optional(v.union([MCPServerCardSchema, v.null()])),
    owner_id: v.optional(v.union([v.string(), v.null()])),
    owner_type: ConsumerTypeSchema,
    visibility: ResourceVisibilitySchema,
    creator_id: v.optional(v.union([v.string(), v.null()])),
    locale: v.optional(v.union([ConnectorLocaleSchema, v.null()])),
    system_prompt: v.optional(v.union([v.string(), v.null()])),
    supported_auth_methods: v.optional(
      v.union([v.array(PublicAuthenticationMethodSchema), v.null()]),
    ),
    connection_preferences: v.optional(v.union([v.array(ConnectionPreferenceSchema), v.null()])),
    connection_credentials: v.optional(
      v.union([v.array(AuthenticationConfigurationSchema), v.null()]),
    ),
    blocked_by: v.optional(v.array(ConsumerTypeSchema), []),
    private_tool_execution: v.boolean(),
    supports_mcp: v.pipe(
      v.boolean(),
      v.description('Whether this connector exposes an MCP-compatible tool interface.'),
    ),
    mistral: v.optional(v.boolean(), false),
    is_authenticated: v.optional(v.union([v.boolean(), v.null()])),
    tools: v.optional(v.union([v.array(ConnectorToolSchema), v.null()])),
    protocol: v.literal('http'),
    openapi_spec: v.optional(
      v.pipe(
        v.union([ConnectorOpenApiSpecSchema, v.null()]),
        v.description(
          'The OpenAPI spec the connector tools are converted from. Null when it has none.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'HTTPConnector' }),
)

export type HTTPConnector = v.InferOutput<typeof HTTPConnectorSchema>

export const ConnectorSchema = v.pipe(
  v.union([
    v.intersect([MCPConnectorSchema, v.object({ protocol: v.literal('mcp') })]),
    v.intersect([HTTPConnectorSchema, v.object({ protocol: v.literal('http') })]),
  ]),
  v.metadata({ ref: 'Connector' }),
)

export type Connector = v.InferOutput<typeof ConnectorSchema>

export const ConnectorErrorCodeSchema = v.pipe(
  v.picklist([
    'connectors_count_limit_reached',
    'credentials_rejected',
    'server_unreachable',
    'custom_connectors_disabled',
    'connector_in_another_workspace',
    'connection_in_another_workspace',
  ]),
  v.metadata({ ref: 'ConnectorErrorCode' }),
)

export type ConnectorErrorCode = v.InferOutput<typeof ConnectorErrorCodeSchema>

export const ConnectorErrorResponseSchema = v.pipe(
  v.object({ detail: v.string(), code: v.optional(v.union([ConnectorErrorCodeSchema, v.null()])) }),
  v.metadata({ ref: 'ConnectorErrorResponse' }),
)

export type ConnectorErrorResponse = v.InferOutput<typeof ConnectorErrorResponseSchema>

export const OAuth2AuthorizationCodeAuthMethodSchema = v.pipe(
  v.strictObject({
    method_type: v.optional(v.literal('oauth2'), 'oauth2'),
    headers: v.optional(
      v.pipe(
        v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()]),
        v.description('Optional headers sent with requests for this auth method.'),
      ),
    ),
    grant_type: v.optional(v.literal('authorization_code'), 'authorization_code'),
    auth_data: v.pipe(
      AuthDataSchema,
      v.description(
        'OAuth2 client credentials (client_id required; client_secret optional for PKCE flows).',
      ),
    ),
    oauth2_server_metadata: v.optional(
      v.pipe(
        v.union([ExtendedOAuthServerMetadataSchema, v.null()]),
        v.description('OAuth2 authorization server metadata (endpoints, scopes_supported, ...).'),
      ),
    ),
    token_endpoint_auth_method: v.optional(
      v.pipe(
        v.union([v.picklist(['client_secret_post', 'client_secret_basic']), v.null()]),
        v.description(
          'How the client secret is sent to the token endpoint: in the request body (client_secret_post) or in an HTTP Basic header (client_secret_basic). Defaults to client_secret_post.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'OAuth2AuthorizationCodeAuthMethod' }),
)

export type OAuth2AuthorizationCodeAuthMethod = v.InferOutput<
  typeof OAuth2AuthorizationCodeAuthMethodSchema
>

export const OAuth2ClientCredentialsAuthMethodSchema = v.pipe(
  v.strictObject({
    method_type: v.optional(v.literal('oauth2'), 'oauth2'),
    headers: v.optional(
      v.pipe(
        v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()]),
        v.description('Optional headers sent with requests for this auth method.'),
      ),
    ),
    grant_type: v.literal('client_credentials'),
    token_endpoint_auth_method: OAuth2TokenEndpointAuthMethodSchema,
    oauth2_server_metadata: v.pipe(
      ExtendedOAuthServerMetadataSchema,
      v.description('OAuth2 authorization server metadata (endpoints, scopes_supported, ...).'),
    ),
  }),
  v.metadata({ ref: 'OAuth2ClientCredentialsAuthMethod' }),
)

export type OAuth2ClientCredentialsAuthMethod = v.InferOutput<
  typeof OAuth2ClientCredentialsAuthMethodSchema
>

export const OAuth2AuthMethodSchema = v.pipe(
  v.union([
    v.intersect([
      OAuth2AuthorizationCodeAuthMethodSchema,
      v.object({ grant_type: v.literal('authorization_code') }),
    ]),
    v.intersect([
      OAuth2ClientCredentialsAuthMethodSchema,
      v.object({ grant_type: v.literal('client_credentials') }),
    ]),
  ]),
  v.metadata({ ref: 'OAuth2AuthMethod' }),
)

export type OAuth2AuthMethod = v.InferOutput<typeof OAuth2AuthMethodSchema>

export const NoneAuthMethodSchema = v.pipe(
  v.strictObject({
    method_type: v.optional(v.literal('none'), 'none'),
    headers: v.optional(
      v.pipe(
        v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()]),
        v.description('Headers whose values must be provided as credentials.'),
      ),
    ),
  }),
  v.metadata({ ref: 'NoneAuthMethod' }),
)

export type NoneAuthMethod = v.InferOutput<typeof NoneAuthMethodSchema>

export const ConnectorMCPPublicUpdateSchema = v.pipe(
  v.strictObject({
    title: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        v.description('Optional human-readable title for the connector.'),
      ),
    ),
    name: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('The name of the connector.')),
    ),
    description: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('The description of the connector.')),
    ),
    icon_url: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The optional url of the icon you want to associate to the connector.'),
      ),
    ),
    server: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
        v.description(
          'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
        ),
      ),
    ),
    auth_methods: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.union([
              v.union([
                v.intersect([
                  OAuth2AuthMethodSchema,
                  v.object({ method_type: v.literal('oauth2') }),
                ]),
                v.intersect([
                  BearerAuthMethodSchema,
                  v.object({ method_type: v.literal('bearer') }),
                ]),
                v.intersect([NoneAuthMethodSchema, v.object({ method_type: v.literal('none') })]),
              ]),
              AuthenticationMethodCreateOrUpdateRequestSchema,
            ]),
          ),
          v.null(),
        ]),
        v.description('Authentication methods supported by the connector.'),
      ),
    ),
    protocol: v.optional(v.literal('mcp'), 'mcp'),
    system_prompt: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Optional system prompt for the connector.'),
      ),
    ),
  }),
  v.metadata({ ref: 'ConnectorMCPPublicUpdate' }),
)

export type ConnectorMCPPublicUpdate = v.InferOutput<typeof ConnectorMCPPublicUpdateSchema>

export const ConnectorsQueryFiltersSchema = v.pipe(
  v.partial(
    v.object({
      supports_mcp: v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('Filter connectors by whether they expose an MCP-compatible tool interface.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ConnectorsQueryFilters' }),
)

export type ConnectorsQueryFilters = v.InferOutput<typeof ConnectorsQueryFiltersSchema>

export const CredentialsCreateOrUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the credentials. Use this name to access or modify your credentials.',
        ),
      ),
      title: v.optional(
        v.pipe(
          v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
          v.description('Human-readable title for the credentials.'),
        ),
      ),
      is_default: v.optional(
        v.pipe(
          v.union([v.boolean(), v.null()]),
          v.description(
            'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
          ),
        ),
      ),
      credentials: v.optional(
        v.pipe(
          v.union([ConnectionCredentialsInputSchema, v.null()]),
          v.description(
            'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
          ),
        ),
      ),
    }),
    v.description('Request to create or update credentials for a connector.'),
  ),
  v.metadata({ ref: 'CredentialsCreateOrUpdate' }),
)

export type CredentialsCreateOrUpdate = v.InferOutput<typeof CredentialsCreateOrUpdateSchema>

export const CredentialsResponseSchema = v.pipe(
  v.object({
    credentials: v.array(AuthenticationConfigurationSchema),
    connector_preset_credentials_for_auth: v.pipe(
      v.optional(v.array(AuthenticationTypeSchema), []),
      v.metadata({ deprecated: true }),
    ),
  }),
  v.metadata({ ref: 'CredentialsResponse' }),
)

export type CredentialsResponse = v.InferOutput<typeof CredentialsResponseSchema>

export const TextResourceContentsSchema = v.pipe(
  v.pipe(
    v.object({
      uri: v.string(),
      mimeType: v.optional(v.union([v.string(), v.null()])),
      _meta: v.optional(v.union([v.any(), v.null()])),
      text: v.string(),
    }),
    v.description('Text contents of a resource.'),
  ),
  v.metadata({ ref: 'TextResourceContents' }),
)

export type TextResourceContents = v.InferOutput<typeof TextResourceContentsSchema>

export const EmbeddedResourceSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('resource'), 'resource'),
      resource: v.union([TextResourceContentsSchema, BlobResourceContentsSchema]),
      annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
      _meta: v.optional(v.union([v.any(), v.null()])),
    }),
    v.description(
      'The contents of a resource, embedded into a prompt or tool call result.\n\nIt is up to the client how best to render embedded resources for the benefit\nof the LLM and/or the user.',
    ),
  ),
  v.metadata({ ref: 'EmbeddedResource' }),
)

export type EmbeddedResource = v.InferOutput<typeof EmbeddedResourceSchema>

export const ImageContentSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('image'), 'image'),
      data: v.string(),
      mimeType: v.string(),
      annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
      _meta: v.optional(v.union([v.any(), v.null()])),
    }),
    v.description('An image provided to or from an LLM.'),
  ),
  v.metadata({ ref: 'ImageContent' }),
)

export type ImageContent = v.InferOutput<typeof ImageContentSchema>

export const MCPToolSchema = v.pipe(
  v.looseObject({
    name: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
    inputSchema: v.any(),
    execution: v.optional(v.union([ToolExecutionSchema, v.null()])),
    outputSchema: v.optional(v.union([v.any(), v.null()])),
    icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
    annotations: v.optional(v.union([ToolAnnotationsSchema, v.null()])),
    _meta: v.optional(v.union([MCPToolMetaSchema, v.null()])),
  }),
  v.metadata({ ref: 'MCPTool' }),
)

export type MCPTool = v.InferOutput<typeof MCPToolSchema>

export const MessageResponseSchema = v.pipe(
  v.object({ message: v.string() }),
  v.metadata({ ref: 'MessageResponse' }),
)

export type MessageResponse = v.InferOutput<typeof MessageResponseSchema>

export const PaginationResponseSchema = v.pipe(
  v.object({
    next_cursor: v.optional(v.union([v.string(), v.null()])),
    page_size: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'PaginationResponse' }),
)

export type PaginationResponse = v.InferOutput<typeof PaginationResponseSchema>

export const PaginatedConnectorsSchema = v.pipe(
  v.object({ items: v.array(ConnectorSchema), pagination: PaginationResponseSchema }),
  v.metadata({ ref: 'PaginatedConnectors' }),
)

export type PaginatedConnectors = v.InferOutput<typeof PaginatedConnectorsSchema>

export const PublicResourceVisibilitySchema = v.pipe(
  v.pipe(
    v.picklist(['shared_org', 'shared_workspace', 'private']),
    v.description('Connector visibility options.'),
  ),
  v.metadata({ ref: 'PublicResourceVisibility' }),
)

export type PublicResourceVisibility = v.InferOutput<typeof PublicResourceVisibilitySchema>

export const ResourceLinkSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      title: v.optional(v.union([v.string(), v.null()])),
      uri: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      mimeType: v.optional(v.union([v.string(), v.null()])),
      size: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
      annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
      _meta: v.optional(v.union([v.any(), v.null()])),
      type: v.optional(v.literal('resource_link'), 'resource_link'),
    }),
    v.description(
      'A resource that the server is capable of reading, included in a prompt or tool call result.\n\nNote: resource links returned by tools are not guaranteed to appear in the results of `resources/list` requests.',
    ),
  ),
  v.metadata({ ref: 'ResourceLink' }),
)

export type ResourceLink = v.InferOutput<typeof ResourceLinkSchema>

export const TextContentSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('text'), 'text'),
      text: v.string(),
      annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
      _meta: v.optional(v.union([v.any(), v.null()])),
    }),
    v.description('Text provided to or from an LLM.'),
  ),
  v.metadata({ ref: 'TextContent' }),
)

export type TextContent = v.InferOutput<typeof TextContentSchema>

export const AmazonConnectContactSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.literal('amazon_connect'),
      context_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('Amazon Connect session context ID.'),
      ),
      instance_arn: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()])),
      instance_id: v.optional(v.union([v.string(), v.null()])),
      contact_arn: v.optional(v.union([v.string(), v.null()])),
      contact_id: v.optional(v.union([v.string(), v.null()])),
      caller_number: v.optional(v.union([v.string(), v.null()])),
      called_number: v.optional(v.union([v.string(), v.null()])),
      channel: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Contact metadata recorded when Amazon Connect starts a session.'),
  ),
  v.metadata({ ref: 'AmazonConnectContact' }),
)

export type AmazonConnectContact = v.InferOutput<typeof AmazonConnectContactSchema>

export const AudioLLMConfigSchema = v.pipe(
  v.partial(v.object({ model: v.string() })),
  v.metadata({ ref: 'AudioLLMConfig' }),
)

export type AudioLLMConfig = v.InferOutput<typeof AudioLLMConfigSchema>

export const AudioTTSConfigSchema = v.pipe(
  v.partial(
    v.object({
      model: v.string(),
      voice_id: v.string(),
      expressiveness: v.union([v.pipe(v.number(), v.minValue(1), v.maxValue(5)), v.null()]),
    }),
  ),
  v.metadata({ ref: 'AudioTTSConfig' }),
)

export type AudioTTSConfig = v.InferOutput<typeof AudioTTSConfigSchema>

export const AudioTurnDetectionConfigSchema = v.pipe(
  v.partial(
    v.object({
      start_threshold: v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
      eager_end_threshold: v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
      end_threshold: v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
      min_silence_ms: v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      end_timeout_ms: v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
    }),
  ),
  v.metadata({ ref: 'AudioTurnDetectionConfig' }),
)

export type AudioTurnDetectionConfig = v.InferOutput<typeof AudioTurnDetectionConfigSchema>

export const AudioSTTConfigSchema = v.pipe(
  v.object({
    model: v.optional(v.string()),
    language: v.optional(v.union([v.pipe(v.string(), v.regex(/^[a-z]{2}$/)), v.null()])),
    context_bias: v.optional(v.union([v.array(v.string()), v.null()])),
    target_streaming_delay_ms: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(80), v.maxValue(1200)), v.null()]),
      240,
    ),
    turn_detection: v.optional(v.union([AudioTurnDetectionConfigSchema, v.null()])),
  }),
  v.metadata({ ref: 'AudioSTTConfig' }),
)

export type AudioSTTConfig = v.InferOutput<typeof AudioSTTConfigSchema>

export const AudioInactivityConfigSchema = v.pipe(
  v.object({
    timeout_ms: v.pipe(v.number(), v.integer(), v.minValue(1000), v.maxValue(300000)),
    messages: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/\S/), v.minCodePoints(1), v.maxCodePoints(500))),
        v.maxLength(5),
      ),
    ),
    max_reminders: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  }),
  v.metadata({ ref: 'AudioInactivityConfig' }),
)

export type AudioInactivityConfig = v.InferOutput<typeof AudioInactivityConfigSchema>

export const AudioTurnConfigSchema = v.pipe(
  v.partial(
    v.object({
      allow_interruptions: v.boolean(),
      inactivity: v.union([AudioInactivityConfigSchema, v.null()]),
    }),
  ),
  v.metadata({ ref: 'AudioTurnConfig' }),
)

export type AudioTurnConfig = v.InferOutput<typeof AudioTurnConfigSchema>

export const StaticToolFillerSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('static'), 'static'),
    text: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  }),
  v.metadata({ ref: 'StaticToolFiller' }),
)

export type StaticToolFiller = v.InferOutput<typeof StaticToolFillerSchema>

export const GeneratedToolFillerSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.optional(v.literal('generated'), 'generated'),
      instructions: v.optional(
        v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)), v.null()]),
      ),
      fallback: v.optional(
        v.union([
          v.union([v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })])]),
          v.null(),
        ]),
      ),
    }),
    v.description(
      "A filler the model writes for each call, in the user's language.\n\n`instructions` guide what it says. `fallback` is spoken when it writes none;\nwithout one, the call is silent.",
    ),
  ),
  v.metadata({ ref: 'GeneratedToolFiller' }),
)

export type GeneratedToolFiller = v.InferOutput<typeof GeneratedToolFillerSchema>

export const VoiceAgentWebSearchToolSchema = v.pipe(
  v.strictObject({
    tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
    type: v.optional(v.literal('web_search'), 'web_search'),
    filler: v.optional(
      v.union([
        v.union([
          v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
          v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
        ]),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'VoiceAgentWebSearchTool' }),
)

export type VoiceAgentWebSearchTool = v.InferOutput<typeof VoiceAgentWebSearchToolSchema>

export const VoiceAgentDocumentLibraryToolSchema = v.pipe(
  v.strictObject({
    tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
    type: v.optional(v.literal('document_library'), 'document_library'),
    library_ids: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('Ids of the library in which to search.'),
    ),
    filler: v.optional(
      v.union([
        v.union([
          v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
          v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
        ]),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'VoiceAgentDocumentLibraryTool' }),
)

export type VoiceAgentDocumentLibraryTool = v.InferOutput<
  typeof VoiceAgentDocumentLibraryToolSchema
>

export const VoiceAgentCustomConnectorSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('connector'), 'connector'),
    connector_id: v.string(),
    authorization: v.optional(
      v.pipe(
        v.union([
          v.union([
            v.intersect([OAuth2TokenAuthSchema, v.object({ type: v.literal('oauth2-token') })]),
            v.intersect([APIKeyAuthSchema, v.object({ type: v.literal('api-key') })]),
          ]),
          v.null(),
        ]),
        v.description(
          'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
    filler: v.optional(
      v.union([
        v.union([
          v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
          v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
        ]),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'VoiceAgentCustomConnector' }),
)

export type VoiceAgentCustomConnector = v.InferOutput<typeof VoiceAgentCustomConnectorSchema>

export const FunctionRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,64}$/)),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(1024)), ''),
    strict: v.optional(v.boolean(), false),
    parameters: v.any(),
  }),
  v.metadata({ ref: 'FunctionRequest' }),
)

export type FunctionRequest = v.InferOutput<typeof FunctionRequestSchema>

export const VoiceAgentFunctionToolRequestSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('function'), 'function'),
    function: FunctionRequestSchema,
    filler: v.optional(
      v.union([
        v.union([
          v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
          v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
        ]),
        v.null(),
      ]),
    ),
    timeout_ms: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)), v.null()]),
    ),
  }),
  v.metadata({ ref: 'VoiceAgentFunctionToolRequest' }),
)

export type VoiceAgentFunctionToolRequest = v.InferOutput<
  typeof VoiceAgentFunctionToolRequestSchema
>

export const PhoneDestinationSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('phone'), 'phone'),
    number: v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
  }),
  v.metadata({ ref: 'PhoneDestination' }),
)

export type PhoneDestination = v.InferOutput<typeof PhoneDestinationSchema>

export const SipDestinationSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('sip'), 'sip'),
    uri: v.pipe(v.string(), v.regex(/^sips?:[^\s@]+@[^\s@]+$/)),
  }),
  v.metadata({ ref: 'SipDestination' }),
)

export type SipDestination = v.InferOutput<typeof SipDestinationSchema>

export const TransferTargetSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9_-]{0,31}$/)),
      condition: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      destination: v.union([
        v.intersect([PhoneDestinationSchema, v.object({ type: v.literal('phone') })]),
        v.intersect([SipDestinationSchema, v.object({ type: v.literal('sip') })]),
      ]),
    }),
    v.description(
      'One allowed hand-off, chosen by the model through `id` alone.\n\nThe address never reaches the model: it only sees `id` and `condition`, so it\ncannot dial a near-miss of a real number.',
    ),
  ),
  v.metadata({ ref: 'TransferTarget' }),
)

export type TransferTarget = v.InferOutput<typeof TransferTargetSchema>

export const TransferCallToolSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('transfer_call'), 'transfer_call'),
    destinations: v.pipe(v.array(TransferTargetSchema), v.minLength(1), v.maxLength(10)),
    filler: v.optional(
      v.union([
        v.union([
          v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
          v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
        ]),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'TransferCallTool' }),
)

export type TransferCallTool = v.InferOutput<typeof TransferCallToolSchema>

export const HangUpToolSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('hang_up'), 'hang_up'),
    filler: v.optional(
      v.union([
        v.union([
          v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
          v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
        ]),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'HangUpTool' }),
)

export type HangUpTool = v.InferOutput<typeof HangUpToolSchema>

export const AudioAgentConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      llm: AudioLLMConfigSchema,
      tts: AudioTTSConfigSchema,
      stt: AudioSTTConfigSchema,
      turn: AudioTurnConfigSchema,
      instructions: v.union([v.pipe(v.string(), v.maxCodePoints(32000)), v.null()]),
      tools: v.union([
        v.pipe(
          v.array(
            v.union([
              v.intersect([
                VoiceAgentWebSearchToolSchema,
                v.object({ type: v.literal('web_search') }),
              ]),
              v.intersect([
                VoiceAgentDocumentLibraryToolSchema,
                v.object({ type: v.literal('document_library') }),
              ]),
              v.intersect([
                VoiceAgentCustomConnectorSchema,
                v.object({ type: v.literal('connector') }),
              ]),
              v.intersect([
                VoiceAgentFunctionToolRequestSchema,
                v.object({ type: v.literal('function') }),
              ]),
              v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transfer_call') })]),
              v.intersect([HangUpToolSchema, v.object({ type: v.literal('hang_up') })]),
            ]),
          ),
          v.maxLength(32),
        ),
        v.null(),
      ]),
      welcome_message: v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()]),
    }),
  ),
  v.metadata({ ref: 'AudioAgentConfigurationRequest' }),
)

export type AudioAgentConfigurationRequest = v.InferOutput<
  typeof AudioAgentConfigurationRequestSchema
>

export const VoiceAgentFunctionToolSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('function'), 'function'),
    function: FunctionSchema,
    filler: v.optional(
      v.union([
        v.union([
          v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
          v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
        ]),
        v.null(),
      ]),
    ),
    timeout_ms: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)), v.null()]),
    ),
  }),
  v.metadata({ ref: 'VoiceAgentFunctionTool' }),
)

export type VoiceAgentFunctionTool = v.InferOutput<typeof VoiceAgentFunctionToolSchema>

export const AudioAgentConfigurationResponseConfigSchema = v.pipe(
  v.object({
    llm: AudioLLMConfigSchema,
    tts: AudioTTSConfigSchema,
    stt: AudioSTTConfigSchema,
    turn: AudioTurnConfigSchema,
    instructions: v.optional(v.union([v.string(), v.null()])),
    tools: v.optional(
      v.union([
        v.array(
          v.union([
            v.intersect([
              VoiceAgentWebSearchToolSchema,
              v.object({ type: v.literal('web_search') }),
            ]),
            v.intersect([
              VoiceAgentDocumentLibraryToolSchema,
              v.object({ type: v.literal('document_library') }),
            ]),
            v.intersect([
              VoiceAgentCustomConnectorSchema,
              v.object({ type: v.literal('connector') }),
            ]),
            v.intersect([VoiceAgentFunctionToolSchema, v.object({ type: v.literal('function') })]),
            v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transfer_call') })]),
            v.intersect([HangUpToolSchema, v.object({ type: v.literal('hang_up') })]),
          ]),
        ),
        v.null(),
      ]),
    ),
    welcome_message: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'AudioAgentConfigurationResponseConfig' }),
)

export type AudioAgentConfigurationResponseConfig = v.InferOutput<
  typeof AudioAgentConfigurationResponseConfigSchema
>

export const AudioAgentCreateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.maxCodePoints(255)),
    description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()])),
    configuration: AudioAgentConfigurationRequestSchema,
  }),
  v.metadata({ ref: 'AudioAgentCreateRequest' }),
)

export type AudioAgentCreateRequest = v.InferOutput<typeof AudioAgentCreateRequestSchema>

export const AudioAgentResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    owner_id: v.string(),
    name: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    version: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    configuration: v.optional(v.union([AudioAgentConfigurationResponseConfigSchema, v.null()])),
  }),
  v.metadata({ ref: 'AudioAgentResponse' }),
)

export type AudioAgentResponse = v.InferOutput<typeof AudioAgentResponseSchema>

export const AudioAgentListPageSchema = v.pipe(
  v.object({
    data: v.array(AudioAgentResponseSchema),
    next_page_token: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Cursor for the next page, null on the last page'),
      ),
    ),
  }),
  v.metadata({ ref: 'AudioAgentListPage' }),
)

export type AudioAgentListPage = v.InferOutput<typeof AudioAgentListPageSchema>

export const AudioAgentSessionSummarySchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      agent_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      started_at: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description('When the first participant joined, null if nobody ever did.'),
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Seconds from the first participant joining to the session ending, null if nobody joined or it is still running.',
          ),
        ),
      ),
      phone_number_id: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.null(),
          ]),
          v.description('Set when the session came in over telephony.'),
        ),
      ),
      bridge_metadata: v.optional(v.union([AmazonConnectContactSchema, v.null()])),
    }),
    v.description('A session of a saved agent, without its transcript.'),
  ),
  v.metadata({ ref: 'AudioAgentSessionSummary' }),
)

export type AudioAgentSessionSummary = v.InferOutput<typeof AudioAgentSessionSummarySchema>

export const AudioAgentSessionListPageSchema = v.pipe(
  v.object({
    data: v.array(AudioAgentSessionSummarySchema),
    next_page_token: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Cursor for the next page, null on the last page'),
      ),
    ),
  }),
  v.metadata({ ref: 'AudioAgentSessionListPage' }),
)

export type AudioAgentSessionListPage = v.InferOutput<typeof AudioAgentSessionListPageSchema>

export const AudioAgentUpdateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.maxCodePoints(255)),
    description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()])),
    configuration: AudioAgentConfigurationRequestSchema,
  }),
  v.metadata({ ref: 'AudioAgentUpdateRequest' }),
)

export type AudioAgentUpdateRequest = v.InferOutput<typeof AudioAgentUpdateRequestSchema>

export const AudioToolCallSchema = v.pipe(
  v.object({
    id: v.string(),
    name: v.string(),
    arguments: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('JSON text, or null when unavailable or withheld.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AudioToolCall' }),
)

export type AudioToolCall = v.InferOutput<typeof AudioToolCallSchema>

export const AudioLatencyBreakdownAssistantSchema = v.pipe(
  v.partial(
    v.object({
      llm_ttft_ms: v.union([v.number(), v.null()]),
      llm_duration_ms: v.union([v.number(), v.null()]),
      tts_ttfb_ms: v.union([v.number(), v.null()]),
      tts_duration_ms: v.union([v.number(), v.null()]),
      e2e_latency_ms: v.union([v.number(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'AudioLatencyBreakdownAssistant' }),
)

export type AudioLatencyBreakdownAssistant = v.InferOutput<
  typeof AudioLatencyBreakdownAssistantSchema
>

export const AudioAssistantTranscriptTurnSchema = v.pipe(
  v.object({
    content: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
        ),
      ),
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    duration_ms: v.optional(v.union([v.number(), v.null()])),
    role: v.literal('assistant'),
    is_interruption: v.optional(v.boolean(), false),
    tool_calls: v.optional(
      v.pipe(
        v.array(AudioToolCallSchema),
        v.description(
          'Tools the model requested in this step. Each result follows as a `tool` turn with the same id.',
        ),
      ),
    ),
    latency: AudioLatencyBreakdownAssistantSchema,
  }),
  v.metadata({ ref: 'AudioAssistantTranscriptTurn' }),
)

export type AudioAssistantTranscriptTurn = v.InferOutput<typeof AudioAssistantTranscriptTurnSchema>

export const AudioLatencyBreakdownUserSchema = v.pipe(
  v.partial(
    v.object({
      transcription_delay_ms: v.union([v.number(), v.null()]),
      end_of_turn_delay_ms: v.union([v.number(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'AudioLatencyBreakdownUser' }),
)

export type AudioLatencyBreakdownUser = v.InferOutput<typeof AudioLatencyBreakdownUserSchema>

export const AudioSessionCreateRequestSchema = v.pipe(
  v.partial(
    v.object({
      llm: AudioLLMConfigSchema,
      tts: AudioTTSConfigSchema,
      stt: AudioSTTConfigSchema,
      turn: AudioTurnConfigSchema,
      instructions: v.union([v.pipe(v.string(), v.maxCodePoints(32000)), v.null()]),
      tools: v.union([
        v.pipe(
          v.array(
            v.union([
              v.intersect([
                VoiceAgentWebSearchToolSchema,
                v.object({ type: v.literal('web_search') }),
              ]),
              v.intersect([
                VoiceAgentDocumentLibraryToolSchema,
                v.object({ type: v.literal('document_library') }),
              ]),
              v.intersect([
                VoiceAgentCustomConnectorSchema,
                v.object({ type: v.literal('connector') }),
              ]),
              v.intersect([
                VoiceAgentFunctionToolRequestSchema,
                v.object({ type: v.literal('function') }),
              ]),
              v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transfer_call') })]),
              v.intersect([HangUpToolSchema, v.object({ type: v.literal('hang_up') })]),
            ]),
          ),
          v.maxLength(32),
        ),
        v.null(),
      ]),
      welcome_message: v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()]),
      agent_id: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      agent_version: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      worker_name: v.pipe(
        v.union([v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{0,64}$/)), v.null()]),
        v.description(
          "Custom worker to dispatch to: omit it for the managed worker, send an empty string for the workspace's default custom worker, or the name a worker registered with. Custom workers must be enabled for the workspace.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AudioSessionCreateRequest' }),
)

export type AudioSessionCreateRequest = v.InferOutput<typeof AudioSessionCreateRequestSchema>

export const AudioSessionCreateResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    participant_token: v.string(),
    server_url: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    function_tools: v.optional(
      v.pipe(
        v.array(VoiceAgentFunctionToolSchema),
        v.description(
          'Effective function declarations after saved-agent and session overrides are merged. Connected SDKs can compare them with their local handlers.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AudioSessionCreateResponse' }),
)

export type AudioSessionCreateResponse = v.InferOutput<typeof AudioSessionCreateResponseSchema>

export const AudioSessionPhoneNumberSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identifier: v.pipe(v.string(), v.description('What the caller dialed to reach this number.')),
      name: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('The line the call came in on, as it stands now.'),
  ),
  v.metadata({ ref: 'AudioSessionPhoneNumber' }),
)

export type AudioSessionPhoneNumber = v.InferOutput<typeof AudioSessionPhoneNumberSchema>

export const AudioSessionPhoneCallSchema = v.pipe(
  v.pipe(
    v.object({
      phone_number_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      phone_number: v.optional(
        v.pipe(
          v.union([AudioSessionPhoneNumberSchema, v.null()]),
          v.description(
            'The number as it stands now, or null once it has been released or when you cannot read it.',
          ),
        ),
      ),
    }),
    v.description(
      'The phone line a session is attached to.\n\nPresent only when the caller reached the agent over telephony, `null` for a\nsession started from a browser or the API.',
    ),
  ),
  v.metadata({ ref: 'AudioSessionPhoneCall' }),
)

export type AudioSessionPhoneCall = v.InferOutput<typeof AudioSessionPhoneCallSchema>

export const AudioUserTranscriptTurnSchema = v.pipe(
  v.object({
    content: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
        ),
      ),
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    duration_ms: v.optional(v.union([v.number(), v.null()])),
    role: v.literal('user'),
    latency: AudioLatencyBreakdownUserSchema,
  }),
  v.metadata({ ref: 'AudioUserTranscriptTurn' }),
)

export type AudioUserTranscriptTurn = v.InferOutput<typeof AudioUserTranscriptTurnSchema>

export const AudioToolTranscriptTurnStatusSchema = v.pipe(
  v.picklist(['success', 'error', 'unknown']),
  v.metadata({ ref: 'AudioToolTranscriptTurnStatus' }),
)

export type AudioToolTranscriptTurnStatus = v.InferOutput<
  typeof AudioToolTranscriptTurnStatusSchema
>

export const AudioToolTranscriptTurnSchema = v.pipe(
  v.object({
    role: v.literal('tool'),
    tool_call_id: v.string(),
    name: v.string(),
    result: v.optional(
      v.pipe(
        v.any(),
        v.description('Decoded JSON or plain text; null when unavailable or withheld.'),
      ),
    ),
    status: AudioToolTranscriptTurnStatusSchema,
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the tool started executing.'),
    ),
    duration_ms: v.optional(v.union([v.number(), v.null()])),
  }),
  v.metadata({ ref: 'AudioToolTranscriptTurn' }),
)

export type AudioToolTranscriptTurn = v.InferOutput<typeof AudioToolTranscriptTurnSchema>

export const AudioSessionResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: v.picklist(['active', 'ended']),
    num_participants: v.pipe(v.number(), v.integer()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    phone_call: v.optional(v.union([AudioSessionPhoneCallSchema, v.null()])),
    bridge_metadata: v.optional(v.union([AmazonConnectContactSchema, v.null()])),
    transcripts: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.union([
              v.intersect([AudioUserTranscriptTurnSchema, v.object({ role: v.literal('user') })]),
              v.intersect([
                AudioAssistantTranscriptTurnSchema,
                v.object({ role: v.literal('assistant') }),
              ]),
              v.intersect([AudioToolTranscriptTurnSchema, v.object({ role: v.literal('tool') })]),
            ]),
          ),
          v.null(),
        ]),
        v.description(
          'The turns of the conversation, or null while no transcript has been recorded for this session yet.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AudioSessionResponse' }),
)

export type AudioSessionResponse = v.InferOutput<typeof AudioSessionResponseSchema>

export const AudioSessionTurnUpdateSchema = v.pipe(
  v.partial(v.strictObject({ allow_interruptions: v.union([v.boolean(), v.null()]) })),
  v.metadata({ ref: 'AudioSessionTurnUpdate' }),
)

export type AudioSessionTurnUpdate = v.InferOutput<typeof AudioSessionTurnUpdateSchema>

export const AudioSessionUpdateRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      instructions: v.union([v.pipe(v.string(), v.maxCodePoints(32000)), v.null()]),
      tools: v.union([
        v.pipe(
          v.array(
            v.union([
              v.intersect([
                VoiceAgentWebSearchToolSchema,
                v.object({ type: v.literal('web_search') }),
              ]),
              v.intersect([
                VoiceAgentDocumentLibraryToolSchema,
                v.object({ type: v.literal('document_library') }),
              ]),
              v.intersect([
                VoiceAgentCustomConnectorSchema,
                v.object({ type: v.literal('connector') }),
              ]),
              v.intersect([
                VoiceAgentFunctionToolRequestSchema,
                v.object({ type: v.literal('function') }),
              ]),
              v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transfer_call') })]),
              v.intersect([HangUpToolSchema, v.object({ type: v.literal('hang_up') })]),
            ]),
          ),
          v.maxLength(32),
        ),
        v.null(),
      ]),
      turn: v.union([AudioSessionTurnUpdateSchema, v.null()]),
    }),
  ),
  v.metadata({ ref: 'AudioSessionUpdateRequest' }),
)

export type AudioSessionUpdateRequest = v.InferOutput<typeof AudioSessionUpdateRequestSchema>

export const AudioSessionUpdateResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      status: v.picklist(['active', 'ended']),
      num_participants: v.pipe(v.number(), v.integer()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      phone_call: v.optional(v.union([AudioSessionPhoneCallSchema, v.null()])),
      bridge_metadata: v.optional(v.union([AmazonConnectContactSchema, v.null()])),
    }),
    v.description(
      'The session the update was sent to. The agent applies the update at its\nnext turn boundary and reports the outcome through the `session_updated`\nand `session_update_failed` webhooks.',
    ),
  ),
  v.metadata({ ref: 'AudioSessionUpdateResponse' }),
)

export type AudioSessionUpdateResponse = v.InferOutput<typeof AudioSessionUpdateResponseSchema>

export const VoiceGenderSchema = v.pipe(
  v.picklist(['female', 'male', 'neutral']),
  v.metadata({ ref: 'VoiceGender' }),
)

export type VoiceGender = v.InferOutput<typeof VoiceGenderSchema>

export const VoiceCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      languages: v.optional(v.pipe(v.array(v.string()), v.maxLength(16)), []),
      gender: v.optional(v.union([VoiceGenderSchema, v.null()])),
      age: v.optional(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(120)), v.null()]),
      ),
      tags: v.optional(
        v.union([
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
            v.maxLength(16),
          ),
          v.null(),
        ]),
      ),
      color: v.optional(v.union([v.string(), v.null()])),
      description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()])),
      retention_notice: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
        30,
      ),
      sample_audio: v.optional(
        v.pipe(v.union([v.string(), v.null()]), v.description('Base64-encoded audio file')),
      ),
      sample_filename: v.optional(
        v.pipe(
          v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)), v.null()]),
          v.description('Original filename for extension detection'),
        ),
      ),
    }),
    v.description('Request model for creating a new voice with base64 audio.'),
  ),
  v.metadata({ ref: 'VoiceCreateRequest' }),
)

export type VoiceCreateRequest = v.InferOutput<typeof VoiceCreateRequestSchema>

export const VoiceKindSchema = v.pipe(v.picklist(['ivc', 'pvc']), v.metadata({ ref: 'VoiceKind' }))

export type VoiceKind = v.InferOutput<typeof VoiceKindSchema>

export const VoiceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      slug: v.optional(v.union([v.string(), v.null()])),
      languages: v.optional(v.array(v.string()), []),
      gender: v.optional(v.union([v.string(), v.null()])),
      age: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      tags: v.optional(v.union([v.array(v.string()), v.null()])),
      color: v.optional(v.union([v.string(), v.null()])),
      description: v.optional(v.union([v.string(), v.null()])),
      retention_notice: v.optional(v.pipe(v.number(), v.integer()), 30),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user_id: v.union([v.string(), v.null()]),
      trimmed_seconds: v.optional(v.union([v.number(), v.null()])),
      kind: v.pipe(
        v.optional(VoiceKindSchema, 'ivc'),
        v.description(
          'Cloning technology behind the voice: ivc for instant cloning, pvc for professional cloning.',
        ),
      ),
      type: v.pipe(v.picklist(['preset', 'custom']), v.metadata({ readOnly: true })),
    }),
    v.description('Schema for voice response'),
  ),
  v.metadata({ ref: 'VoiceResponse' }),
)

export type VoiceResponse = v.InferOutput<typeof VoiceResponseSchema>

export const VoiceListPageSchema = v.pipe(
  v.object({
    data: v.array(VoiceResponseSchema),
    next_page_token: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Cursor for the next page, null on the last page'),
      ),
    ),
  }),
  v.metadata({ ref: 'VoiceListPage' }),
)

export type VoiceListPage = v.InferOutput<typeof VoiceListPageSchema>

export const VoiceListResponseSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.array(VoiceResponseSchema),
      total: v.pipe(v.number(), v.integer()),
      page: v.pipe(v.number(), v.integer()),
      page_size: v.pipe(v.number(), v.integer()),
      total_pages: v.pipe(v.number(), v.integer()),
    }),
    v.description('Schema for voice list response'),
  ),
  v.metadata({ ref: 'VoiceListResponse' }),
)

export type VoiceListResponse = v.InferOutput<typeof VoiceListResponseSchema>

export const VoiceUpdateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)), v.null()]),
        languages: v.union([v.pipe(v.array(v.string()), v.maxLength(16)), v.null()]),
        gender: v.union([VoiceGenderSchema, v.null()]),
        age: v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(120)), v.null()]),
        tags: v.union([
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
            v.maxLength(16),
          ),
          v.null(),
        ]),
        description: v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()]),
        retention_notice: v.union([
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
          v.null(),
        ]),
      }),
    ),
    v.description('Request model for partially updating voice metadata.'),
  ),
  v.metadata({ ref: 'VoiceUpdateRequest' }),
)

export type VoiceUpdateRequest = v.InferOutput<typeof VoiceUpdateRequestSchema>

export const VoiceAgentErrorEventSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('error'), 'error'),
      source: v.picklist([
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
      code: v.string(),
      message: v.string(),
      fatal: v.boolean(),
      payload: v.optional(v.union([v.any(), v.null()]), null),
    }),
    v.description('Shared error envelope for worker and SDK failures.'),
  ),
  v.metadata({ ref: 'VoiceAgentErrorEvent' }),
)

export type VoiceAgentErrorEvent = v.InferOutput<typeof VoiceAgentErrorEventSchema>

export const VoiceAgentStateChangedEventSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('agent.state.changed'), 'agent.state.changed'),
    old_state: v.picklist(['initializing', 'idle', 'listening', 'thinking', 'speaking']),
    state: v.picklist(['initializing', 'idle', 'listening', 'thinking', 'speaking']),
    ts: v.number(),
  }),
  v.metadata({ ref: 'VoiceAgentStateChangedEvent' }),
)

export type VoiceAgentStateChangedEvent = v.InferOutput<typeof VoiceAgentStateChangedEventSchema>

export const VoiceAgentToolCallEndedEventSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('tool_call.ended'), 'tool_call.ended'),
      id: v.string(),
      name: v.string(),
      phase: v.optional(v.literal('ended'), 'ended'),
      ts: v.number(),
      arguments: v.string(),
      status: v.picklist(['done', 'error', 'cancelled']),
      result: v.optional(v.union([v.string(), v.null()]), null),
    }),
    v.description(
      '`result` is the exact text the model received: the tool output, the\nerror message when `status` is "error", or null when "cancelled".',
    ),
  ),
  v.metadata({ ref: 'VoiceAgentToolCallEndedEvent' }),
)

export type VoiceAgentToolCallEndedEvent = v.InferOutput<typeof VoiceAgentToolCallEndedEventSchema>

export const VoiceAgentToolCallStartedEventSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('tool_call.started'), 'tool_call.started'),
    id: v.string(),
    name: v.string(),
    phase: v.optional(v.literal('started'), 'started'),
    ts: v.number(),
  }),
  v.metadata({ ref: 'VoiceAgentToolCallStartedEvent' }),
)

export type VoiceAgentToolCallStartedEvent = v.InferOutput<
  typeof VoiceAgentToolCallStartedEventSchema
>

export const VoiceAgentTranscriptEventSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('transcription.segment'), 'transcription.segment'),
      id: v.string(),
      role: v.picklist(['user', 'assistant']),
      content: v.string(),
      final: v.boolean(),
      ts: v.number(),
      start_time: v.optional(v.union([v.number(), v.null()]), null),
      end_time: v.optional(v.union([v.number(), v.null()]), null),
      language: v.optional(v.union([v.string(), v.null()]), null),
    }),
    v.description('Cumulative segment text. Updates with the same id replace earlier text.'),
  ),
  v.metadata({ ref: 'VoiceAgentTranscriptEvent' }),
)

export type VoiceAgentTranscriptEvent = v.InferOutput<typeof VoiceAgentTranscriptEventSchema>

export const VoiceAgentEventSchema = v.pipe(
  v.union([
    v.intersect([
      VoiceAgentToolCallStartedEventSchema,
      v.object({ type: v.literal('tool_call.started') }),
    ]),
    v.intersect([
      VoiceAgentToolCallEndedEventSchema,
      v.object({ type: v.literal('tool_call.ended') }),
    ]),
    v.intersect([VoiceAgentErrorEventSchema, v.object({ type: v.literal('error') })]),
    v.intersect([
      VoiceAgentTranscriptEventSchema,
      v.object({ type: v.literal('transcription.segment') }),
    ]),
    v.intersect([
      VoiceAgentStateChangedEventSchema,
      v.object({ type: v.literal('agent.state.changed') }),
    ]),
  ]),
  v.metadata({ ref: 'VoiceAgentEvent' }),
)

export type VoiceAgentEvent = v.InferOutput<typeof VoiceAgentEventSchema>

export const EncodedPayloadOptionsSchema = v.pipe(
  v.picklist(['offloaded', 'encrypted', 'encrypted-partial', 'compressed']),
  v.metadata({ ref: 'EncodedPayloadOptions' }),
)

export type EncodedPayloadOptions = v.InferOutput<typeof EncodedPayloadOptionsSchema>

export const JSONPayloadResponseSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.optional(v.literal('json'), 'json'),
        v.description('Discriminator indicating this is a raw JSON payload.'),
      ),
      value: v.pipe(
        v.any(),
        v.description(
          'The JSON-serializable payload value. When encrypted, contains base64-encoded data.',
        ),
      ),
      encoding_options: v.optional(
        v.pipe(
          v.union([v.array(EncodedPayloadOptionsSchema), v.null()]),
          v.description('Encoding options applied to the payload.'),
        ),
      ),
    }),
    v.description(
      'A payload containing arbitrary JSON data.\n\nUsed for complete state snapshots or final results.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
    ),
  ),
  v.metadata({ ref: 'JSONPayloadResponse' }),
)

export type JSONPayloadResponse = v.InferOutput<typeof JSONPayloadResponseSchema>

export const ActivityTaskCompletedAttributesResponseSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the activity task within the workflow.'),
      ),
      activity_name: v.pipe(
        v.string(),
        v.description('The registered name of the activity being executed.'),
      ),
      result: v.pipe(
        JSONPayloadResponseSchema,
        v.description('The result returned by the activity.'),
      ),
    }),
    v.description('Attributes for activity task completed events.'),
  ),
  v.metadata({ ref: 'ActivityTaskCompletedAttributesResponse' }),
)

export type ActivityTaskCompletedAttributesResponse = v.InferOutput<
  typeof ActivityTaskCompletedAttributesResponseSchema
>

export const ActivityTaskCompletedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('ACTIVITY_TASK_COMPLETED'), 'ACTIVITY_TASK_COMPLETED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        ActivityTaskCompletedAttributesResponseSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when an activity task completes successfully.\n\nContains timing information about the successful execution.',
    ),
  ),
  v.metadata({ ref: 'ActivityTaskCompletedResponse' }),
)

export type ActivityTaskCompletedResponse = v.InferOutput<
  typeof ActivityTaskCompletedResponseSchema
>

export const FailureSchema = v.pipe(
  v.pipe(
    v.object({
      message: v.pipe(v.string(), v.description('A human-readable description of the failure.')),
    }),
    v.description('Represents an error or exception that occurred during execution.'),
  ),
  v.metadata({ ref: 'Failure' }),
)

export type Failure = v.InferOutput<typeof FailureSchema>

export const ActivityTaskFailedAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the activity task within the workflow.'),
      ),
      activity_name: v.pipe(
        v.string(),
        v.description('The registered name of the activity being executed.'),
      ),
      attempt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The final attempt number that failed (1-indexed).'),
      ),
      failure: v.pipe(
        FailureSchema,
        v.description('Details about the failure that caused the activity to fail.'),
      ),
    }),
    v.description('Attributes for activity task failed events (final failure after all retries).'),
  ),
  v.metadata({ ref: 'ActivityTaskFailedAttributes' }),
)

export type ActivityTaskFailedAttributes = v.InferOutput<typeof ActivityTaskFailedAttributesSchema>

export const ActivityTaskFailedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('ACTIVITY_TASK_FAILED'), 'ACTIVITY_TASK_FAILED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        ActivityTaskFailedAttributesSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when an activity task fails after exhausting all retry attempts.\n\nThis is a terminal event indicating the activity could not complete successfully.',
    ),
  ),
  v.metadata({ ref: 'ActivityTaskFailedResponse' }),
)

export type ActivityTaskFailedResponse = v.InferOutput<typeof ActivityTaskFailedResponseSchema>

export const ActivityTaskRetryingAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the activity task within the workflow.'),
      ),
      activity_name: v.pipe(
        v.string(),
        v.description('The registered name of the activity being executed.'),
      ),
      attempt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The attempt number that failed (1-indexed).'),
      ),
      failure: v.pipe(
        FailureSchema,
        v.description('Details about the failure that caused the retry.'),
      ),
    }),
    v.description('Attributes for activity task retrying events.'),
  ),
  v.metadata({ ref: 'ActivityTaskRetryingAttributes' }),
)

export type ActivityTaskRetryingAttributes = v.InferOutput<
  typeof ActivityTaskRetryingAttributesSchema
>

export const ActivityTaskRetryingResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('ACTIVITY_TASK_RETRYING'), 'ACTIVITY_TASK_RETRYING'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        ActivityTaskRetryingAttributesSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when an activity task fails and will be retried.\n\nContains information about the failed attempt and the error that occurred.',
    ),
  ),
  v.metadata({ ref: 'ActivityTaskRetryingResponse' }),
)

export type ActivityTaskRetryingResponse = v.InferOutput<typeof ActivityTaskRetryingResponseSchema>

export const ActivityTaskStartedAttributesResponseSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the activity task within the workflow.'),
      ),
      activity_name: v.pipe(
        v.string(),
        v.description('The registered name of the activity being executed.'),
      ),
      input: v.pipe(
        JSONPayloadResponseSchema,
        v.description('The input arguments passed to the activity.'),
      ),
    }),
    v.description('Attributes for activity task started events.'),
  ),
  v.metadata({ ref: 'ActivityTaskStartedAttributesResponse' }),
)

export type ActivityTaskStartedAttributesResponse = v.InferOutput<
  typeof ActivityTaskStartedAttributesResponseSchema
>

export const ActivityTaskStartedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('ACTIVITY_TASK_STARTED'), 'ACTIVITY_TASK_STARTED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        ActivityTaskStartedAttributesResponseSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when an activity task begins execution.\n\nThis is the first event for an activity, emitted on the first attempt only.\nSubsequent retry attempts emit ACTIVITY_TASK_RETRYING instead.',
    ),
  ),
  v.metadata({ ref: 'ActivityTaskStartedResponse' }),
)

export type ActivityTaskStartedResponse = v.InferOutput<typeof ActivityTaskStartedResponseSchema>

export const BatchExecutionBodySchema = v.pipe(
  v.object({
    execution_ids: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
      v.description('List of execution IDs to process'),
    ),
  }),
  v.metadata({ ref: 'BatchExecutionBody' }),
)

export type BatchExecutionBody = v.InferOutput<typeof BatchExecutionBodySchema>

export const BatchExecutionResultSchema = v.pipe(
  v.object({
    status: v.pipe(v.string(), v.description('Status of the operation (success/failure)')),
    error: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Error message if operation failed')),
    ),
  }),
  v.metadata({ ref: 'BatchExecutionResult' }),
)

export type BatchExecutionResult = v.InferOutput<typeof BatchExecutionResultSchema>

export const BatchExecutionResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.record(v.string(), BatchExecutionResultSchema),
        v.description('Mapping of execution_id to result with status and optional error message'),
      ),
    }),
  ),
  v.metadata({ ref: 'BatchExecutionResponse' }),
)

export type BatchExecutionResponse = v.InferOutput<typeof BatchExecutionResponseSchema>

export const CreateDeploymentArchiveRequestSchema = v.pipe(
  v.pipe(
    v.object({
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(268435456)),
        v.description(
          'Size of the gzipped tar in bytes, at most 256 MiB. The upload URL accepts exactly this size.',
        ),
      ),
    }),
    v.description('The size of the gzipped tar a managed deployment will build from.'),
  ),
  v.metadata({ ref: 'CreateDeploymentArchiveRequest' }),
)

export type CreateDeploymentArchiveRequest = v.InferOutput<
  typeof CreateDeploymentArchiveRequestSchema
>

export const DeploymentSecretBindingSchema = v.pipe(
  v.pipe(
    v.object({
      env_var_name: v.pipe(
        v.string(),
        v.description(
          "Environment variable the worker process reads; the secret's name lives in 'reference'.",
        ),
      ),
      reference: v.pipe(
        v.string(),
        v.description(
          "Secret reference as 'secret:workspace:&lt;NAME&gt;'. Resolved at boot by the runtime-init container; the value never reaches the control plane.",
        ),
      ),
    }),
    v.description(
      'Binds one env var to one platform secret; the value is resolved at boot, never stored.',
    ),
  ),
  v.metadata({ ref: 'DeploymentSecretBinding' }),
)

export type DeploymentSecretBinding = v.InferOutput<typeof DeploymentSecretBindingSchema>

export const DeploymentMistralCloudBackendSpecSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.optional(v.picklist(['mistral_cloud', 'koyeb']), 'mistral_cloud'),
      build_directory: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Docker build context, as a path in the repo. Defaults to the repo root.'),
        ),
      ),
      dockerfile_path: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            "Path to the Dockerfile, relative to 'build_directory'. Defaults to 'Dockerfile'.",
          ),
        ),
      ),
      secrets: v.optional(
        v.pipe(
          v.union([v.array(DeploymentSecretBindingSchema), v.null()]),
          v.description(
            "Secrets to bind to the worker, as 'secret:workspace:&lt;NAME&gt;' references. Each is available during build and run: as a Dockerfile build arg (declare a matching 'ARG') and as an env var. On update, the field carries the complete set: send the full list to rebind, an empty list to unbind all, omit it to leave the bindings unchanged.",
          ),
        ),
      ),
    }),
    v.description('Worker configuration for the Mistral Cloud backend.'),
  ),
  v.metadata({ ref: 'DeploymentMistralCloudBackendSpec' }),
)

export type DeploymentMistralCloudBackendSpec = v.InferOutput<
  typeof DeploymentMistralCloudBackendSpecSchema
>

export const DeploymentWorkerSpecInputSchema = v.pipe(
  v.object({
    github_url: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
        ),
      ),
    ),
    repository_url: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "Repository to build the worker from, set instead of 'archive_id': a GitHub repository (`https://github.com/&lt;owner&gt;/&lt;repo&gt;`) or a repository on the Mistral git server (`https://api.globalaegis.net/v1/git/&lt;workspace&gt;/&lt;repo&gt;.git`). On the git server you must be able to read the repository; the worker builds from an archive of 'revision' and 'build_directory'.",
        ),
      ),
    ),
    revision: v.optional(v.union([v.string(), v.null()]), 'main'),
    archive_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          "Mistral Cloud archive to build the worker from instead of a repository. The archive is the whole build context: 'dockerfile_path' is relative to its root, and 'build_directory' must be unset.",
        ),
      ),
    ),
    backend_spec: v.optional(
      v.pipe(
        v.union([DeploymentMistralCloudBackendSpecSchema, v.null()]),
        v.description('Backend-specific configuration for the Mistral Cloud backend.'),
      ),
    ),
    requested_roles: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description(
          "Workspace roles, by name, that the deployment's service account holds beyond `workflow_executor`. Granted only if the deploying user holds them.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DeploymentWorkerSpecInput' }),
)

export type DeploymentWorkerSpecInput = v.InferOutput<typeof DeploymentWorkerSpecInputSchema>

export const DeploymentResourceConfigSchema = v.pipe(
  v.partial(v.object({ replicas: v.union([v.pipe(v.number(), v.integer()), v.null()]) })),
  v.metadata({ ref: 'DeploymentResourceConfig' }),
)

export type DeploymentResourceConfig = v.InferOutput<typeof DeploymentResourceConfigSchema>

export const CreateDeploymentRequestSchema = v.pipe(
  v.object({
    name: v.string(),
    spec: DeploymentWorkerSpecInputSchema,
    resources: v.optional(v.union([DeploymentResourceConfigSchema, v.null()])),
    hardened: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'CreateDeploymentRequest' }),
)

export type CreateDeploymentRequest = v.InferOutput<typeof CreateDeploymentRequestSchema>

export const CustomTaskCanceledAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      custom_task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the custom task within the workflow.'),
      ),
      custom_task_type: v.pipe(
        v.string(),
        v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
      ),
      reason: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Optional reason provided for the cancellation.'),
        ),
      ),
    }),
    v.description('Attributes for custom task canceled events.'),
  ),
  v.metadata({ ref: 'CustomTaskCanceledAttributes' }),
)

export type CustomTaskCanceledAttributes = v.InferOutput<typeof CustomTaskCanceledAttributesSchema>

export const CustomTaskCanceledResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('CUSTOM_TASK_CANCELED'), 'CUSTOM_TASK_CANCELED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        CustomTaskCanceledAttributesSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a custom task is canceled.\n\nIndicates the task was explicitly stopped before completion.',
    ),
  ),
  v.metadata({ ref: 'CustomTaskCanceledResponse' }),
)

export type CustomTaskCanceledResponse = v.InferOutput<typeof CustomTaskCanceledResponseSchema>

export const CustomTaskCompletedAttributesResponseSchema = v.pipe(
  v.pipe(
    v.object({
      custom_task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the custom task within the workflow.'),
      ),
      custom_task_type: v.pipe(
        v.string(),
        v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
      ),
      payload: v.pipe(
        JSONPayloadResponseSchema,
        v.description('The final result of the custom task.'),
      ),
    }),
    v.description('Attributes for custom task completed events.'),
  ),
  v.metadata({ ref: 'CustomTaskCompletedAttributesResponse' }),
)

export type CustomTaskCompletedAttributesResponse = v.InferOutput<
  typeof CustomTaskCompletedAttributesResponseSchema
>

export const CustomTaskCompletedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('CUSTOM_TASK_COMPLETED'), 'CUSTOM_TASK_COMPLETED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        CustomTaskCompletedAttributesResponseSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a custom task completes successfully.\n\nContains the final result of the task execution.',
    ),
  ),
  v.metadata({ ref: 'CustomTaskCompletedResponse' }),
)

export type CustomTaskCompletedResponse = v.InferOutput<typeof CustomTaskCompletedResponseSchema>

export const CustomTaskFailedAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      custom_task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the custom task within the workflow.'),
      ),
      custom_task_type: v.pipe(
        v.string(),
        v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
      ),
      failure: v.pipe(
        FailureSchema,
        v.description('Details about the failure that caused the task to fail.'),
      ),
    }),
    v.description('Attributes for custom task failed events.'),
  ),
  v.metadata({ ref: 'CustomTaskFailedAttributes' }),
)

export type CustomTaskFailedAttributes = v.InferOutput<typeof CustomTaskFailedAttributesSchema>

export const CustomTaskFailedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('CUSTOM_TASK_FAILED'), 'CUSTOM_TASK_FAILED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        CustomTaskFailedAttributesSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a custom task fails.\n\nContains details about the failure for debugging and error handling.',
    ),
  ),
  v.metadata({ ref: 'CustomTaskFailedResponse' }),
)

export type CustomTaskFailedResponse = v.InferOutput<typeof CustomTaskFailedResponseSchema>

export const EncryptedPatchValueSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('__encrypted__'), value: v.string() }),
    v.description(
      'Wrapper for encrypted patch values in selective json_patch encryption.\n\nWhen partial encryption mode is enabled and a patch targets an EncryptedStrField,\nthe patch value is encrypted and wrapped in this structure.\n\nThe type field acts as a discriminator to distinguish this from user data.',
    ),
  ),
  v.metadata({ ref: 'EncryptedPatchValue' }),
)

export type EncryptedPatchValue = v.InferOutput<typeof EncryptedPatchValueSchema>

export const JSONPatchAppendSchema = v.pipe(
  v.object({
    path: v.pipe(
      v.string(),
      v.description(
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
      ),
    ),
    value: v.pipe(
      v.union([v.string(), EncryptedPatchValueSchema]),
      v.description(
        'The value to use for the operation. A string to append to the existing value, or an EncryptedPatchValue wrapper when encryption is applied.',
      ),
    ),
    op: v.pipe(
      v.literal('append'),
      v.description(
        "'append' is an extension for efficient string concatenation in streaming scenarios.",
      ),
    ),
  }),
  v.metadata({ ref: 'JSONPatchAppend' }),
)

export type JSONPatchAppend = v.InferOutput<typeof JSONPatchAppendSchema>

export const JSONPatchAddSchema = v.pipe(
  v.object({
    path: v.pipe(
      v.string(),
      v.description(
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
      ),
    ),
    value: v.pipe(v.any(), v.description('The value to use for the operation')),
    op: v.pipe(v.literal('add'), v.description('Add operation ')),
  }),
  v.metadata({ ref: 'JSONPatchAdd' }),
)

export type JSONPatchAdd = v.InferOutput<typeof JSONPatchAddSchema>

export const JSONPatchReplaceSchema = v.pipe(
  v.object({
    path: v.pipe(
      v.string(),
      v.description(
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
      ),
    ),
    value: v.pipe(v.any(), v.description('The value to use for the operation')),
    op: v.pipe(v.literal('replace'), v.description('Replace operation')),
  }),
  v.metadata({ ref: 'JSONPatchReplace' }),
)

export type JSONPatchReplace = v.InferOutput<typeof JSONPatchReplaceSchema>

export const JSONPatchRemoveSchema = v.pipe(
  v.object({
    path: v.pipe(
      v.string(),
      v.description(
        "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
      ),
    ),
    value: v.pipe(v.any(), v.description('The value to use for the operation')),
    op: v.pipe(v.literal('remove'), v.description('Remove operation')),
  }),
  v.metadata({ ref: 'JSONPatchRemove' }),
)

export type JSONPatchRemove = v.InferOutput<typeof JSONPatchRemoveSchema>

export const JSONPatchSchema = v.pipe(
  v.union([
    v.intersect([JSONPatchAppendSchema, v.object({ op: v.literal('append') })]),
    v.intersect([JSONPatchAddSchema, v.object({ op: v.literal('add') })]),
    v.intersect([JSONPatchReplaceSchema, v.object({ op: v.literal('replace') })]),
    v.intersect([JSONPatchRemoveSchema, v.object({ op: v.literal('remove') })]),
  ]),
  v.metadata({ ref: 'JSONPatch' }),
)

export type JSONPatch = v.InferOutput<typeof JSONPatchSchema>

export const JSONPatchPayloadValueResponseSchema = v.pipe(
  v.union([v.array(JSONPatchSchema), v.string()]),
  v.metadata({ ref: 'JSONPatchPayloadValueResponse' }),
)

export type JSONPatchPayloadValueResponse = v.InferOutput<
  typeof JSONPatchPayloadValueResponseSchema
>

export const JSONPatchPayloadResponseSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.optional(v.literal('json_patch'), 'json_patch'),
        v.description('Discriminator indicating this is a JSON Patch payload.'),
      ),
      value: v.pipe(
        JSONPatchPayloadValueResponseSchema,
        v.description(
          'The list of JSON Patch operations. When encrypted, contains base64-encoded data.',
        ),
      ),
      encoding_options: v.optional(
        v.pipe(
          v.union([v.array(EncodedPayloadOptionsSchema), v.null()]),
          v.description('Encoding options applied to the payload.'),
        ),
      ),
    }),
    v.description(
      'A payload containing a list of JSON Patch operations.\n\nUsed for streaming incremental updates to workflow state.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
    ),
  ),
  v.metadata({ ref: 'JSONPatchPayloadResponse' }),
)

export type JSONPatchPayloadResponse = v.InferOutput<typeof JSONPatchPayloadResponseSchema>

export const CustomTaskInProgressAttributesResponseSchema = v.pipe(
  v.pipe(
    v.object({
      custom_task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the custom task within the workflow.'),
      ),
      custom_task_type: v.pipe(
        v.string(),
        v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
      ),
      payload: v.pipe(
        v.union([
          v.intersect([JSONPayloadResponseSchema, v.object({ type: v.literal('json') })]),
          v.intersect([
            JSONPatchPayloadResponseSchema,
            v.object({ type: v.literal('json_patch') }),
          ]),
        ]),
        v.description('The current state or incremental update for the task.'),
      ),
    }),
    v.description('Attributes for custom task in-progress events with streaming updates.'),
  ),
  v.metadata({ ref: 'CustomTaskInProgressAttributesResponse' }),
)

export type CustomTaskInProgressAttributesResponse = v.InferOutput<
  typeof CustomTaskInProgressAttributesResponseSchema
>

export const CustomTaskInProgressResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('CUSTOM_TASK_IN_PROGRESS'), 'CUSTOM_TASK_IN_PROGRESS'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        CustomTaskInProgressAttributesResponseSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted during custom task execution to report progress.\n\nThis event supports streaming updates via JSON or JSON Patch payloads,\nenabling real-time progress tracking for long-running tasks.',
    ),
  ),
  v.metadata({ ref: 'CustomTaskInProgressResponse' }),
)

export type CustomTaskInProgressResponse = v.InferOutput<typeof CustomTaskInProgressResponseSchema>

export const CustomTaskStartedAttributesResponseSchema = v.pipe(
  v.pipe(
    v.object({
      custom_task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the custom task within the workflow.'),
      ),
      custom_task_type: v.pipe(
        v.string(),
        v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
      ),
      payload: v.optional(
        v.pipe(
          JSONPayloadResponseSchema,
          v.description('The initial state or payload for the custom task.'),
        ),
      ),
    }),
    v.description('Attributes for custom task started events.'),
  ),
  v.metadata({ ref: 'CustomTaskStartedAttributesResponse' }),
)

export type CustomTaskStartedAttributesResponse = v.InferOutput<
  typeof CustomTaskStartedAttributesResponseSchema
>

export const CustomTaskStartedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('CUSTOM_TASK_STARTED'), 'CUSTOM_TASK_STARTED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        CustomTaskStartedAttributesResponseSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a custom task begins execution.\n\nCustom tasks represent user-defined units of work within a workflow,\nsuch as LLM calls, API requests, or data processing steps.',
    ),
  ),
  v.metadata({ ref: 'CustomTaskStartedResponse' }),
)

export type CustomTaskStartedResponse = v.InferOutput<typeof CustomTaskStartedResponseSchema>

export const CustomTaskTimedOutAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      custom_task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the custom task within the workflow.'),
      ),
      custom_task_type: v.pipe(
        v.string(),
        v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
      ),
      timeout_type: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('The type of timeout that occurred.'),
        ),
      ),
    }),
    v.description('Attributes for custom task timed out events.'),
  ),
  v.metadata({ ref: 'CustomTaskTimedOutAttributes' }),
)

export type CustomTaskTimedOutAttributes = v.InferOutput<typeof CustomTaskTimedOutAttributesSchema>

export const CustomTaskTimedOutResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('CUSTOM_TASK_TIMED_OUT'), 'CUSTOM_TASK_TIMED_OUT'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        CustomTaskTimedOutAttributesSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a custom task exceeds its timeout.\n\nIndicates the task did not complete within its configured time limit.',
    ),
  ),
  v.metadata({ ref: 'CustomTaskTimedOutResponse' }),
)

export type CustomTaskTimedOutResponse = v.InferOutput<typeof CustomTaskTimedOutResponseSchema>

export const DeploymentArchiveResponseSchema = v.pipe(
  v.pipe(
    v.object({
      archive_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Mistral Cloud archive the worker builds from'),
      ),
      download_url: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'A signed URL to download the archive, which expires within 24 hours. Null once Mistral Cloud has deleted the archive.',
          ),
        ),
      ),
    }),
    v.description(
      'The archive a managed deployment builds from, with a signed URL to download it.',
    ),
  ),
  v.metadata({ ref: 'DeploymentArchiveResponse' }),
)

export type DeploymentArchiveResponse = v.InferOutput<typeof DeploymentArchiveResponseSchema>

export const DeploymentArchiveUploadResponseSchema = v.pipe(
  v.pipe(
    v.object({
      archive_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description("Pass it as the spec's `archive_id` once the upload has finished."),
      ),
      upload_url: v.pipe(
        v.string(),
        v.description(
          'A signed URL to PUT the tarball to. It grants write access, so keep it secret.',
        ),
      ),
      upload_headers: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Headers the PUT must send for the signed URL to accept it.'),
      ),
    }),
    v.description(
      'An empty archive, and where to upload the tarball a managed deployment then builds from.',
    ),
  ),
  v.metadata({ ref: 'DeploymentArchiveUploadResponse' }),
)

export type DeploymentArchiveUploadResponse = v.InferOutput<
  typeof DeploymentArchiveUploadResponseSchema
>

export const DeploymentBuildStateSchema = v.pipe(
  v.partial(
    v.object({
      phase: v.union([v.string(), v.null()]),
      commit_sha: v.union([v.string(), v.null()]),
      image: v.union([v.string(), v.null()]),
      message: v.union([v.string(), v.null()]),
      started_at: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      finished_at: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeploymentBuildState' }),
)

export type DeploymentBuildState = v.InferOutput<typeof DeploymentBuildStateSchema>

export const LocationTypeSchema = v.pipe(
  v.picklist(['local', 'k8s', 'managed']),
  v.metadata({ ref: 'LocationType' }),
)

export type LocationType = v.InferOutput<typeof LocationTypeSchema>

export const DeploymentLocationSchema = v.pipe(
  v.object({
    location_type: v.pipe(
      LocationTypeSchema,
      v.description("Where the deployment runs: 'local', 'k8s', or 'managed'"),
    ),
    k8s_cluster: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('K8s cluster name, if applicable')),
    ),
    k8s_namespace: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('K8s namespace, if applicable')),
    ),
  }),
  v.metadata({ ref: 'DeploymentLocation' }),
)

export type DeploymentLocation = v.InferOutput<typeof DeploymentLocationSchema>

export const DeploymentK8sBackendSpecSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.optional(v.literal('kubernetes'), 'kubernetes'),
      entrypoint: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            "Either a 'module:function' reference (e.g. 'worker:main') or a '.py' script path relative to 'working_dir'.",
          ),
        ),
      ),
      working_dir: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            "Path in the repo holding the worker's pyproject.toml, for monorepo layouts. Leave empty for single-package repos.",
          ),
        ),
      ),
    }),
    v.description('Worker configuration for the Kubernetes backend.'),
  ),
  v.metadata({ ref: 'DeploymentK8sBackendSpec' }),
)

export type DeploymentK8sBackendSpec = v.InferOutput<typeof DeploymentK8sBackendSpecSchema>

export const GitCommitAuthorSchema = v.pipe(
  v.partial(
    v.object({
      name: v.union([v.string(), v.null()]),
      username: v.union([v.string(), v.null()]),
      html_url: v.union([v.string(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'GitCommitAuthor' }),
)

export type GitCommitAuthor = v.InferOutput<typeof GitCommitAuthorSchema>

export const GitCommitMetadataSchema = v.pipe(
  v.object({
    sha: v.string(),
    message: v.optional(v.union([v.string(), v.null()])),
    author: v.optional(v.union([GitCommitAuthorSchema, v.null()])),
    html_url: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'GitCommitMetadata' }),
)

export type GitCommitMetadata = v.InferOutput<typeof GitCommitMetadataSchema>

export const DeploymentWorkerSpecResponseSchema = v.pipe(
  v.object({
    github_url: v.pipe(
      v.string(),
      v.description(
        'GitHub repository the worker builds from. Empty for a worker built from an archive.',
      ),
    ),
    type: v.optional(v.string(), 'workflows_worker'),
    repository_url: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Repository the worker builds from, on GitHub or the git server, if any.'),
      ),
    ),
    revision: v.optional(v.union([v.string(), v.null()])),
    archive_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Archive the worker builds from, if any.'),
      ),
    ),
    backend_spec: v.pipe(
      v.union([
        v.intersect([
          DeploymentMistralCloudBackendSpecSchema,
          v.object({ type: v.picklist(['koyeb', 'mistral_cloud']) }),
        ]),
        v.intersect([DeploymentK8sBackendSpecSchema, v.object({ type: v.literal('kubernetes') })]),
      ]),
      v.description(
        "Backend-specific configuration. 'mistral_cloud' is Mistral Cloud; 'kubernetes' is a deployment that already runs on Kubernetes.",
      ),
    ),
    restarted_at: v.optional(v.union([v.string(), v.null()])),
    commit: v.optional(v.union([GitCommitMetadataSchema, v.null()])),
    requested_roles: v.optional(v.union([v.array(v.string()), v.null()])),
  }),
  v.metadata({ ref: 'DeploymentWorkerSpecResponse' }),
)

export type DeploymentWorkerSpecResponse = v.InferOutput<typeof DeploymentWorkerSpecResponseSchema>

export const DeploymentObservedStateSchema = v.pipe(
  v.object({
    phase: v.optional(v.union([v.string(), v.null()])),
    available_replicas: v.optional(v.pipe(v.number(), v.integer()), 0),
    ready_replicas: v.optional(v.pipe(v.number(), v.integer()), 0),
    endpoint: v.optional(v.union([v.string(), v.null()])),
    message: v.optional(v.union([v.string(), v.null()])),
    last_seen: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    deployed_revision: v.optional(v.union([v.string(), v.null()])),
    generation: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    last_phase_changed_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    build_state: v.optional(v.union([DeploymentBuildStateSchema, v.null()])),
  }),
  v.metadata({ ref: 'DeploymentObservedState' }),
)

export type DeploymentObservedState = v.InferOutput<typeof DeploymentObservedStateSchema>

export const ManagedDeploymentResponseSchema = v.pipe(
  v.object({
    service_id: v.string(),
    name: v.string(),
    spec: DeploymentWorkerSpecResponseSchema,
    resources: DeploymentResourceConfigSchema,
    status: DeploymentObservedStateSchema,
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    stopped: v.optional(v.boolean(), false),
    rollout_status: v.optional(v.union([v.string(), v.null()])),
    created_by: v.optional(v.union([v.string(), v.null()])),
    updated_by: v.optional(v.union([v.string(), v.null()])),
    deployed_by: v.optional(v.union([v.string(), v.null()])),
    deployed_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    is_hardened: v.optional(v.boolean(), false),
    runtime_credential_id: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
    runtime_principal_type: v.optional(v.union([PrincipalTypeSchema, v.null()])),
  }),
  v.metadata({ ref: 'ManagedDeploymentResponse' }),
)

export type ManagedDeploymentResponse = v.InferOutput<typeof ManagedDeploymentResponseSchema>

export const DeploymentWorkerResponseSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Worker name')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the worker first registered'),
    ),
    last_heartbeat: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the worker last registered'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Deprecated alias of last_heartbeat'),
      v.metadata({ deprecated: true }),
    ),
    is_active: v.pipe(
      v.boolean(),
      v.description("Whether this worker's liveness key is currently alive"),
    ),
    location: v.optional(
      v.pipe(
        v.union([DeploymentLocationSchema, v.null()]),
        v.description('Where the worker is running; null if the worker did not report a location'),
      ),
    ),
  }),
  v.metadata({ ref: 'DeploymentWorkerResponse' }),
)

export type DeploymentWorkerResponse = v.InferOutput<typeof DeploymentWorkerResponseSchema>

export const DeploymentDetailResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the deployment'),
    ),
    name: v.pipe(v.string(), v.description('Deployment name')),
    is_active: v.pipe(v.boolean(), v.description('Whether at least one worker is currently live')),
    is_hardened: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the deployment only accepts registrations from authorized principals'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the deployment was first registered'),
    ),
    last_heartbeat: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the deployment last saw a worker registration'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Deprecated alias of last_heartbeat'),
      v.metadata({ deprecated: true }),
    ),
    owner: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('User id that owns the deployment, or null when it is administrator-managed'),
      ),
    ),
    location: v.optional(
      v.pipe(
        v.union([DeploymentLocationSchema, v.null()]),
        v.description('Where the deployment is running'),
        v.metadata({ deprecated: true }),
      ),
    ),
    worker_count: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('Number of workers registered to the deployment'),
    ),
    active_worker_count: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('Number of workers currently live within the liveness cutoff'),
    ),
    locations: v.optional(
      v.pipe(
        v.array(LocationTypeSchema),
        v.description("Distinct location types reported by the deployment's workers"),
      ),
    ),
    managed: v.optional(
      v.pipe(
        v.union([ManagedDeploymentResponseSchema, v.null()]),
        v.description(
          'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
        ),
      ),
    ),
    workers: v.pipe(
      v.array(DeploymentWorkerResponseSchema),
      v.description('Workers registered for the deployment'),
    ),
  }),
  v.metadata({ ref: 'DeploymentDetailResponse' }),
)

export type DeploymentDetailResponse = v.InferOutput<typeof DeploymentDetailResponseSchema>

export const DeploymentResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the deployment'),
    ),
    name: v.pipe(v.string(), v.description('Deployment name')),
    is_active: v.pipe(v.boolean(), v.description('Whether at least one worker is currently live')),
    is_hardened: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the deployment only accepts registrations from authorized principals'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the deployment was first registered'),
    ),
    last_heartbeat: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the deployment last saw a worker registration'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Deprecated alias of last_heartbeat'),
      v.metadata({ deprecated: true }),
    ),
    owner: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('User id that owns the deployment, or null when it is administrator-managed'),
      ),
    ),
    location: v.optional(
      v.pipe(
        v.union([DeploymentLocationSchema, v.null()]),
        v.description('Where the deployment is running'),
        v.metadata({ deprecated: true }),
      ),
    ),
    worker_count: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('Number of workers registered to the deployment'),
    ),
    active_worker_count: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('Number of workers currently live within the liveness cutoff'),
    ),
    locations: v.optional(
      v.pipe(
        v.array(LocationTypeSchema),
        v.description("Distinct location types reported by the deployment's workers"),
      ),
    ),
    managed: v.optional(
      v.pipe(
        v.union([ManagedDeploymentResponseSchema, v.null()]),
        v.description(
          'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'DeploymentResponse' }),
)

export type DeploymentResponse = v.InferOutput<typeof DeploymentResponseSchema>

export const DeploymentListResponseSchema = v.pipe(
  v.object({
    deployments: v.pipe(v.array(DeploymentResponseSchema), v.description('List of deployments')),
    next_cursor: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Cursor for the next page of results'),
    ),
    workspace_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Workspace ID the results are scoped to'),
    ),
  }),
  v.metadata({ ref: 'DeploymentListResponse' }),
)

export type DeploymentListResponse = v.InferOutput<typeof DeploymentListResponseSchema>

export const DeploymentLogRecordSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    trace_id: v.string(),
    span_id: v.string(),
    severity_text: v.string(),
    body: v.string(),
    log_attributes: v.record(v.string(), v.string()),
  }),
  v.metadata({ ref: 'DeploymentLogRecord' }),
)

export type DeploymentLogRecord = v.InferOutput<typeof DeploymentLogRecordSchema>

export const DeploymentLogSearchResponseSchema = v.pipe(
  v.object({
    results: v.array(DeploymentLogRecordSchema),
    next_cursor: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'DeploymentLogSearchResponse' }),
)

export type DeploymentLogSearchResponse = v.InferOutput<typeof DeploymentLogSearchResponseSchema>

export const DeploymentLogTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['build', 'runtime']),
    v.description(
      "Which log stream a deployment's logs come from.\n\n`runtime` is what the workers themselves emit. `build` only exists for managed\ndeployments: it is the image build pipeline's output, which no worker reports.",
    ),
  ),
  v.metadata({ ref: 'DeploymentLogType' }),
)

export type DeploymentLogType = v.InferOutput<typeof DeploymentLogTypeSchema>

export const DeploymentResourceConfigUpdateSchema = v.pipe(
  v.partial(v.object({ replicas: v.union([v.pipe(v.number(), v.integer()), v.null()]) })),
  v.metadata({ ref: 'DeploymentResourceConfigUpdate' }),
)

export type DeploymentResourceConfigUpdate = v.InferOutput<
  typeof DeploymentResourceConfigUpdateSchema
>

export const DeploymentWorkerListResponseSchema = v.pipe(
  v.object({
    workers: v.pipe(
      v.array(DeploymentWorkerResponseSchema),
      v.description('Workers registered for the deployment'),
    ),
    next_cursor: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Cursor for the next page of results'),
    ),
  }),
  v.metadata({ ref: 'DeploymentWorkerListResponse' }),
)

export type DeploymentWorkerListResponse = v.InferOutput<typeof DeploymentWorkerListResponseSchema>

export const EventProgressStatusSchema = v.pipe(
  v.picklist(['RUNNING', 'COMPLETED', 'FAILED']),
  v.metadata({ ref: 'EventProgressStatus' }),
)

export type EventProgressStatus = v.InferOutput<typeof EventProgressStatusSchema>

export const EventSourceSchema = v.pipe(
  v.picklist(['DATABASE', 'LIVE', 'HYBRID']),
  v.metadata({ ref: 'EventSource' }),
)

export type EventSource = v.InferOutput<typeof EventSourceSchema>

export const EventTypeSchema = v.pipe(
  v.picklist(['EVENT', 'EVENT_PROGRESS']),
  v.metadata({ ref: 'EventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const ExecutionLogRecordSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    trace_id: v.string(),
    span_id: v.string(),
    severity_text: v.string(),
    body: v.string(),
    log_attributes: v.record(v.string(), v.string()),
  }),
  v.metadata({ ref: 'ExecutionLogRecord' }),
)

export type ExecutionLogRecord = v.InferOutput<typeof ExecutionLogRecordSchema>

export const ExecutionLogSearchResponseSchema = v.pipe(
  v.object({
    results: v.array(ExecutionLogRecordSchema),
    next_cursor: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'ExecutionLogSearchResponse' }),
)

export type ExecutionLogSearchResponse = v.InferOutput<typeof ExecutionLogSearchResponseSchema>

export const ExecutionTraceInfoResponseSchema = v.pipe(
  v.object({
    otel_trace_id: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('The ID of the trace, if available')),
    ),
    has_trace_data: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether trace data is available in the trace backend for this execution'),
    ),
  }),
  v.metadata({ ref: 'ExecutionTraceInfoResponse' }),
)

export type ExecutionTraceInfoResponse = v.InferOutput<typeof ExecutionTraceInfoResponseSchema>

export const WorkflowExecutionStartedAttributesResponseSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the task within the workflow execution.'),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow being executed.'),
      ),
      display_name: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('The user-friendly display name of the workflow, if available.'),
        ),
      ),
      input: v.pipe(
        JSONPayloadResponseSchema,
        v.description('The input arguments passed to the workflow.'),
      ),
      attempt: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description(
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        ),
      ),
    }),
    v.description('Attributes for workflow execution started events.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionStartedAttributesResponse' }),
)

export type WorkflowExecutionStartedAttributesResponse = v.InferOutput<
  typeof WorkflowExecutionStartedAttributesResponseSchema
>

export const WorkflowExecutionStartedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('WORKFLOW_EXECUTION_STARTED'), 'WORKFLOW_EXECUTION_STARTED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        WorkflowExecutionStartedAttributesResponseSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a workflow execution begins.\n\nThis is the first event in any workflow execution lifecycle.',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionStartedResponse' }),
)

export type WorkflowExecutionStartedResponse = v.InferOutput<
  typeof WorkflowExecutionStartedResponseSchema
>

export const WorkflowExecutionCompletedAttributesResponseSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the task within the workflow execution.'),
      ),
      result: v.pipe(
        JSONPayloadResponseSchema,
        v.description('The final result returned by the workflow.'),
      ),
      attempt: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description(
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        ),
      ),
    }),
    v.description('Attributes for workflow execution completed events.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionCompletedAttributesResponse' }),
)

export type WorkflowExecutionCompletedAttributesResponse = v.InferOutput<
  typeof WorkflowExecutionCompletedAttributesResponseSchema
>

export const WorkflowExecutionCompletedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('WORKFLOW_EXECUTION_COMPLETED'), 'WORKFLOW_EXECUTION_COMPLETED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        WorkflowExecutionCompletedAttributesResponseSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a workflow execution completes successfully.\n\nThis is a terminal event indicating the workflow finished without errors.',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionCompletedResponse' }),
)

export type WorkflowExecutionCompletedResponse = v.InferOutput<
  typeof WorkflowExecutionCompletedResponseSchema
>

export const WorkflowExecutionFailedAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the task within the workflow execution.'),
      ),
      failure: v.pipe(
        FailureSchema,
        v.description('Details about the failure that caused the workflow to fail.'),
      ),
      attempt: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description(
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        ),
      ),
    }),
    v.description('Attributes for workflow execution failed events.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionFailedAttributes' }),
)

export type WorkflowExecutionFailedAttributes = v.InferOutput<
  typeof WorkflowExecutionFailedAttributesSchema
>

export const WorkflowExecutionFailedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('WORKFLOW_EXECUTION_FAILED'), 'WORKFLOW_EXECUTION_FAILED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        WorkflowExecutionFailedAttributesSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a workflow execution fails due to an unhandled exception.\n\nThis is a terminal event indicating the workflow ended with an error.',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionFailedResponse' }),
)

export type WorkflowExecutionFailedResponse = v.InferOutput<
  typeof WorkflowExecutionFailedResponseSchema
>

export const WorkflowExecutionCanceledAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the task within the workflow execution.'),
      ),
      reason: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Optional reason provided for the cancellation.'),
        ),
      ),
      attempt: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description(
          'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
        ),
      ),
    }),
    v.description('Attributes for workflow execution canceled events.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionCanceledAttributes' }),
)

export type WorkflowExecutionCanceledAttributes = v.InferOutput<
  typeof WorkflowExecutionCanceledAttributesSchema
>

export const WorkflowExecutionCanceledResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('WORKFLOW_EXECUTION_CANCELED'), 'WORKFLOW_EXECUTION_CANCELED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        WorkflowExecutionCanceledAttributesSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a workflow execution is canceled.\n\nThis is a terminal event indicating the workflow was explicitly canceled.',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionCanceledResponse' }),
)

export type WorkflowExecutionCanceledResponse = v.InferOutput<
  typeof WorkflowExecutionCanceledResponseSchema
>

export const WorkflowExecutionContinuedAsNewAttributesResponseSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the task within the workflow execution.'),
      ),
      new_execution_run_id: v.pipe(
        v.string(),
        v.description('The run ID of the new workflow execution that continues this workflow.'),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the continued workflow.'),
      ),
      input: v.pipe(
        JSONPayloadResponseSchema,
        v.description('The input arguments passed to the new workflow execution.'),
      ),
    }),
    v.description('Attributes for workflow execution continued-as-new events.'),
  ),
  v.metadata({ ref: 'WorkflowExecutionContinuedAsNewAttributesResponse' }),
)

export type WorkflowExecutionContinuedAsNewAttributesResponse = v.InferOutput<
  typeof WorkflowExecutionContinuedAsNewAttributesResponseSchema
>

export const WorkflowExecutionContinuedAsNewResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(
          v.literal('WORKFLOW_EXECUTION_CONTINUED_AS_NEW'),
          'WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
        ),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        WorkflowExecutionContinuedAsNewAttributesResponseSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a workflow continues as a new execution.\n\nThis occurs when a workflow uses continue-as-new to reset its history\nwhile maintaining logical continuity.',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionContinuedAsNewResponse' }),
)

export type WorkflowExecutionContinuedAsNewResponse = v.InferOutput<
  typeof WorkflowExecutionContinuedAsNewResponseSchema
>

export const WorkflowTaskTimedOutAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the task within the workflow execution.'),
      ),
      timeout_type: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            "The type of timeout that occurred (e.g., 'START_TO_CLOSE', 'SCHEDULE_TO_START').",
          ),
        ),
      ),
    }),
    v.description('Attributes for workflow task timed out events.'),
  ),
  v.metadata({ ref: 'WorkflowTaskTimedOutAttributes' }),
)

export type WorkflowTaskTimedOutAttributes = v.InferOutput<
  typeof WorkflowTaskTimedOutAttributesSchema
>

export const WorkflowTaskTimedOutResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('WORKFLOW_TASK_TIMED_OUT'), 'WORKFLOW_TASK_TIMED_OUT'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        WorkflowTaskTimedOutAttributesSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a workflow task times out.\n\nThis indicates the workflow task (a unit of workflow execution) exceeded\nits configured timeout.',
    ),
  ),
  v.metadata({ ref: 'WorkflowTaskTimedOutResponse' }),
)

export type WorkflowTaskTimedOutResponse = v.InferOutput<typeof WorkflowTaskTimedOutResponseSchema>

export const WorkflowTaskFailedAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the task within the workflow execution.'),
      ),
      failure: v.pipe(
        FailureSchema,
        v.description('Details about the failure that caused the task to fail.'),
      ),
    }),
    v.description('Attributes for workflow task failed events.'),
  ),
  v.metadata({ ref: 'WorkflowTaskFailedAttributes' }),
)

export type WorkflowTaskFailedAttributes = v.InferOutput<typeof WorkflowTaskFailedAttributesSchema>

export const WorkflowTaskFailedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
      event_timestamp: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp in nanoseconds when the event was created.'),
      ),
      root_workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the root workflow that initiated this execution chain.'),
      ),
      parent_workflow_exec_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
        ),
      ),
      continued_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
          ),
        ),
      ),
      first_execution_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
          ),
        ),
      ),
      chain_run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Temporal schedule ID that triggered this execution, if any.'),
        ),
      ),
      workflow_exec_id: v.pipe(
        v.string(),
        v.description('Execution ID of the workflow that emitted this event.'),
      ),
      workflow_run_id: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('The registered name of the workflow that emitted this event.'),
      ),
      event_type: v.pipe(
        v.optional(v.literal('WORKFLOW_TASK_FAILED'), 'WORKFLOW_TASK_FAILED'),
        v.description('Event type discriminator.'),
      ),
      attributes: v.pipe(
        WorkflowTaskFailedAttributesSchema,
        v.description('Event-specific attributes.'),
      ),
    }),
    v.description(
      'Emitted when a workflow task fails.\n\nThis indicates an error occurred during workflow task execution,\nwhich may trigger a retry depending on configuration.',
    ),
  ),
  v.metadata({ ref: 'WorkflowTaskFailedResponse' }),
)

export type WorkflowTaskFailedResponse = v.InferOutput<typeof WorkflowTaskFailedResponseSchema>

export const ListWorkflowEventResponseSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.array(
        v.union([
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
      ),
      v.description('List of workflow events.'),
    ),
    next_cursor: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Cursor for pagination.')),
    ),
  }),
  v.metadata({ ref: 'ListWorkflowEventResponse' }),
)

export type ListWorkflowEventResponse = v.InferOutput<typeof ListWorkflowEventResponseSchema>

export const NetworkEncodedInputSchema = v.pipe(
  v.object({
    b64payload: v.pipe(v.string(), v.description('The encoded payload')),
    encoding_options: v.pipe(
      v.optional(v.array(EncodedPayloadOptionsSchema), []),
      v.description('The encoding of the payload'),
    ),
    empty: v.pipe(v.optional(v.boolean(), false), v.description('Whether the payload is empty')),
  }),
  v.metadata({ ref: 'NetworkEncodedInput' }),
)

export type NetworkEncodedInput = v.InferOutput<typeof NetworkEncodedInputSchema>

export const ScheduleRangeSchema = v.pipe(
  v.object({
    start: v.pipe(v.number(), v.integer()),
    end: v.optional(v.pipe(v.number(), v.integer()), 0),
    step: v.optional(v.pipe(v.number(), v.integer()), 0),
  }),
  v.metadata({ ref: 'ScheduleRange' }),
)

export type ScheduleRange = v.InferOutput<typeof ScheduleRangeSchema>

export const ScheduleCalendarSchema = v.pipe(
  v.object({
    second: v.optional(v.array(ScheduleRangeSchema), [{ start: 0, end: 0, step: 0 }]),
    minute: v.optional(v.array(ScheduleRangeSchema), [{ start: 0, end: 0, step: 0 }]),
    hour: v.optional(v.array(ScheduleRangeSchema), [{ start: 0, end: 0, step: 0 }]),
    day_of_month: v.optional(v.array(ScheduleRangeSchema), [{ start: 1, end: 31, step: 0 }]),
    month: v.optional(v.array(ScheduleRangeSchema), [{ start: 1, end: 12, step: 0 }]),
    year: v.optional(v.array(ScheduleRangeSchema), []),
    day_of_week: v.optional(v.array(ScheduleRangeSchema), [{ start: 0, end: 6, step: 0 }]),
    comment: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'ScheduleCalendar' }),
)

export type ScheduleCalendar = v.InferOutput<typeof ScheduleCalendarSchema>

export const ScheduleIntervalSchema = v.pipe(
  v.object({
    every: v.pipe(
      v.string(),
      v.regex(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ),
    offset: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'ScheduleInterval' }),
)

export type ScheduleInterval = v.InferOutput<typeof ScheduleIntervalSchema>

export const ScheduleOverlapPolicySchema = v.pipe(
  v.pipe(
    v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5), v.literal(6)]),
    v.description(
      'Controls what happens when a workflow would be started by a schedule but\none is already running.',
    ),
  ),
  v.metadata({ ref: 'ScheduleOverlapPolicy' }),
)

export type ScheduleOverlapPolicy = v.InferOutput<typeof ScheduleOverlapPolicySchema>

export const SchedulePolicySchema = v.pipe(
  v.object({
    catchup_window_seconds: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 31536000),
      v.description(
        'After a Temporal server is unavailable, amount of time in seconds in the past to execute missed actions.',
      ),
    ),
    overlap: v.pipe(
      v.optional(ScheduleOverlapPolicySchema, 1),
      v.description('Policy controlling what to do when a workflow is already running.'),
    ),
    pause_on_failure: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to pause the schedule after a workflow failure.'),
    ),
  }),
  v.metadata({ ref: 'SchedulePolicy' }),
)

export type SchedulePolicy = v.InferOutput<typeof SchedulePolicySchema>

export const PartialScheduleDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        input: v.pipe(v.any(), v.description('Input to provide to the workflow when starting it.')),
        calendars: v.pipe(
          v.array(ScheduleCalendarSchema),
          v.description('Calendar-based specification of times.'),
        ),
        intervals: v.pipe(
          v.array(ScheduleIntervalSchema),
          v.description('Interval-based specification of times.'),
        ),
        cron_expressions: v.pipe(
          v.array(v.string()),
          v.description('Cron-based specification of times.'),
        ),
        skip: v.pipe(
          v.array(ScheduleCalendarSchema),
          v.description('Set of calendar times to skip.'),
        ),
        start_at: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description('Time after which the first action may be run.'),
        ),
        end_at: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description('Time after which no more actions will be run.'),
        ),
        jitter: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ),
            v.null(),
          ]),
          v.description(
            "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
          ),
        ),
        time_zone_name: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('IANA time zone name, for example ``US/Central``.'),
        ),
        policy: v.pipe(SchedulePolicySchema, v.description('Policy for the schedule.')),
        max_executions: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
          ),
        ),
      }),
    ),
    v.description(
      'Schedule definition for partial updates.\n\nAll fields are optional (inherited from _ScheduleRequestBase). Only explicitly-set\nfields are applied during an update; unset fields preserve the existing schedule values.',
    ),
  ),
  v.metadata({ ref: 'PartialScheduleDefinition' }),
)

export type PartialScheduleDefinition = v.InferOutput<typeof PartialScheduleDefinitionSchema>

export const QueryDefinitionSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the query')),
    description: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Description of the query')),
    ),
    input_schema: v.pipe(v.any(), v.description("Input JSON schema of the query's model")),
    output_schema: v.optional(
      v.pipe(
        v.union([v.any(), v.null()]),
        v.description("Output JSON schema of the query's model"),
      ),
    ),
  }),
  v.metadata({ ref: 'QueryDefinition' }),
)

export type QueryDefinition = v.InferOutput<typeof QueryDefinitionSchema>

export const QueryInvocationBodySchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the query to request')),
    input: v.optional(
      v.pipe(
        v.union([NetworkEncodedInputSchema, v.any(), v.null()]),
        v.description('Input data for the query, matching its schema'),
      ),
    ),
  }),
  v.metadata({ ref: 'QueryInvocationBody' }),
)

export type QueryInvocationBody = v.InferOutput<typeof QueryInvocationBodySchema>

export const QueryWorkflowResponseSchema = v.pipe(
  v.object({
    query_name: v.string(),
    result: v.pipe(v.any(), v.description('The result of the Query workflow call')),
  }),
  v.metadata({ ref: 'QueryWorkflowResponse' }),
)

export type QueryWorkflowResponse = v.InferOutput<typeof QueryWorkflowResponseSchema>

export const ResetInvocationBodySchema = v.pipe(
  v.object({
    event_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The event ID to reset the workflow execution to'),
    ),
    reason: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Reason for resetting the workflow execution'),
      ),
    ),
    exclude_signals: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to exclude signals that happened after the reset point'),
    ),
    exclude_updates: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to exclude updates that happened after the reset point'),
    ),
  }),
  v.metadata({ ref: 'ResetInvocationBody' }),
)

export type ResetInvocationBody = v.InferOutput<typeof ResetInvocationBodySchema>

export const ScalarMetricSchema = v.pipe(
  v.pipe(
    v.object({ value: v.union([v.pipe(v.number(), v.integer()), v.number()]) }),
    v.description('Scalar metric with a single value.'),
  ),
  v.metadata({ ref: 'ScalarMetric' }),
)

export type ScalarMetric = v.InferOutput<typeof ScalarMetricSchema>

export const ScheduleDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      input: v.pipe(v.any(), v.description('Input to provide to the workflow when starting it.')),
      calendars: v.optional(
        v.pipe(
          v.array(ScheduleCalendarSchema),
          v.description('Calendar-based specification of times.'),
        ),
      ),
      intervals: v.optional(
        v.pipe(
          v.array(ScheduleIntervalSchema),
          v.description('Interval-based specification of times.'),
        ),
      ),
      cron_expressions: v.optional(
        v.pipe(v.array(v.string()), v.description('Cron-based specification of times.')),
      ),
      skip: v.optional(
        v.pipe(v.array(ScheduleCalendarSchema), v.description('Set of calendar times to skip.')),
      ),
      start_at: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description('Time after which the first action may be run.'),
        ),
      ),
      end_at: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description('Time after which no more actions will be run.'),
        ),
      ),
      jitter: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ),
            v.null(),
          ]),
          v.description(
            "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
          ),
        ),
      ),
      time_zone_name: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('IANA time zone name, for example ``US/Central``.'),
        ),
      ),
      policy: v.optional(v.pipe(SchedulePolicySchema, v.description('Policy for the schedule.'))),
      max_executions: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
          ),
        ),
      ),
      schedule_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Unique identifier for the schedule.'),
        ),
      ),
    }),
    v.description(
      'Specification of the times scheduled actions may occur.\n\nThe times are the union of :py:attr:`calendars`, :py:attr:`intervals`, and\n:py:attr:`cron_expressions` excluding anything in :py:attr:`skip`.\n\nUsed for input where schedule_id is optional (can be provided or auto-generated).',
    ),
  ),
  v.metadata({ ref: 'ScheduleDefinition' }),
)

export type ScheduleDefinition = v.InferOutput<typeof ScheduleDefinitionSchema>

export const ScheduleFutureExecutionSchema = v.pipe(
  v.object({
    scheduled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time the execution is scheduled to run.'),
    ),
  }),
  v.metadata({ ref: 'ScheduleFutureExecution' }),
)

export type ScheduleFutureExecution = v.InferOutput<typeof ScheduleFutureExecutionSchema>

export const ScheduleRecentExecutionSchema = v.pipe(
  v.object({
    scheduled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time the execution was scheduled to run.'),
    ),
    started_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Actual time the execution started.'),
    ),
    execution_id: v.pipe(
      v.string(),
      v.description('ID of the workflow execution that was started.'),
    ),
  }),
  v.metadata({ ref: 'ScheduleRecentExecution' }),
)

export type ScheduleRecentExecution = v.InferOutput<typeof ScheduleRecentExecutionSchema>

export const ScheduleDefinitionOutputSchema = v.pipe(
  v.pipe(
    v.object({
      input: v.pipe(v.any(), v.description('Input to provide to the workflow when starting it.')),
      calendars: v.optional(
        v.pipe(
          v.array(ScheduleCalendarSchema),
          v.description('Calendar-based specification of times.'),
        ),
      ),
      intervals: v.optional(
        v.pipe(
          v.array(ScheduleIntervalSchema),
          v.description('Interval-based specification of times.'),
        ),
      ),
      cron_expressions: v.optional(
        v.pipe(v.array(v.string()), v.description('Cron-based specification of times.')),
      ),
      skip: v.optional(
        v.pipe(v.array(ScheduleCalendarSchema), v.description('Set of calendar times to skip.')),
      ),
      start_at: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description('Time after which the first action may be run.'),
        ),
      ),
      end_at: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description('Time after which no more actions will be run.'),
        ),
      ),
      jitter: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ),
            v.null(),
          ]),
          v.description(
            "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
          ),
        ),
      ),
      time_zone_name: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('IANA time zone name, for example ``US/Central``.'),
        ),
      ),
      policy: v.optional(v.pipe(SchedulePolicySchema, v.description('Policy for the schedule.'))),
      schedule_id: v.pipe(v.string(), v.description('Unique identifier for the schedule.')),
      remaining_executions: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Remaining workflow executions before this schedule stops triggering automatically. null means unlimited; 0 means the limit has been reached and the schedule is exhausted.',
          ),
        ),
      ),
      workflow_name: v.pipe(
        v.string(),
        v.description('Name of the workflow this schedule triggers.'),
      ),
      deployment_name: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Name of the deployment this schedule targets.'),
        ),
      ),
      user_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('ID of the user who created the schedule.'),
        ),
      ),
      paused: v.pipe(v.boolean(), v.description('Whether the schedule is currently paused.')),
      note: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Human-readable note associated with the current pause or resume state.'),
        ),
      ),
      future_executions: v.optional(
        v.pipe(
          v.array(ScheduleFutureExecutionSchema),
          v.description('Upcoming scheduled executions (10 next executions, earliest first).'),
        ),
      ),
      recent_executions: v.optional(
        v.pipe(
          v.array(ScheduleRecentExecutionSchema),
          v.description('Most recent scheduled executions (10 most recent, newest last).'),
        ),
      ),
    }),
    v.description(
      'Output representation of a schedule with required schedule_id.\n\nUsed when returning schedules from the API where schedule_id is always present.',
    ),
  ),
  v.metadata({ ref: 'ScheduleDefinitionOutput' }),
)

export type ScheduleDefinitionOutput = v.InferOutput<typeof ScheduleDefinitionOutputSchema>

export const SignalDefinitionSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the signal')),
    description: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Description of the signal')),
    ),
    input_schema: v.pipe(v.any(), v.description("Input JSON schema of the signal's model")),
  }),
  v.metadata({ ref: 'SignalDefinition' }),
)

export type SignalDefinition = v.InferOutput<typeof SignalDefinitionSchema>

export const SignalInvocationBodySchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the signal to send')),
    input: v.optional(
      v.pipe(
        v.union([NetworkEncodedInputSchema, v.any(), v.null()]),
        v.description('Input data for the signal, matching its schema'),
      ),
    ),
    call_context: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.record(
              v.string(),
              v.union([
                v.boolean(),
                v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(-9007199254740991),
                  v.maxValue(9007199254740991),
                ),
                v.pipe(v.string(), v.regex(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
              ]),
            ),
            v.check((input) =>
              Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SignalInvocationBody' }),
)

export type SignalInvocationBody = v.InferOutput<typeof SignalInvocationBodySchema>

export const SignalWorkflowResponseSchema = v.pipe(
  v.object({ message: v.optional(v.string(), 'Signal accepted') }),
  v.metadata({ ref: 'SignalWorkflowResponse' }),
)

export type SignalWorkflowResponse = v.InferOutput<typeof SignalWorkflowResponseSchema>

export const StreamEventSseErrorDataSchema = v.pipe(
  v.object({ error: v.string(), reason: v.string() }),
  v.metadata({ ref: 'StreamEventSseErrorData' }),
)

export type StreamEventSseErrorData = v.InferOutput<typeof StreamEventSseErrorDataSchema>

export const StreamEventWorkflowContextSchema = v.pipe(
  v.object({
    namespace: v.string(),
    workflow_name: v.string(),
    workflow_exec_id: v.string(),
    parent_workflow_exec_id: v.optional(v.union([v.string(), v.null()])),
    root_workflow_exec_id: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'StreamEventWorkflowContext' }),
)

export type StreamEventWorkflowContext = v.InferOutput<typeof StreamEventWorkflowContextSchema>

export const StreamEventSsePayloadSchema = v.pipe(
  v.object({
    stream: v.string(),
    timestamp: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    data: v.union([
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
    metadata: v.optional(v.any()),
    broker_sequence: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'StreamEventSsePayload' }),
)

export type StreamEventSsePayload = v.InferOutput<typeof StreamEventSsePayloadSchema>

export const TempoTraceAttributeStringValueSchema = v.pipe(
  v.object({ stringValue: v.pipe(v.string(), v.description('The string value of the attribute')) }),
  v.metadata({ ref: 'TempoTraceAttributeStringValue' }),
)

export type TempoTraceAttributeStringValue = v.InferOutput<
  typeof TempoTraceAttributeStringValueSchema
>

export const TempoTraceAttributeIntValueSchema = v.pipe(
  v.object({ intValue: v.pipe(v.string(), v.description('The integer value of the attribute')) }),
  v.metadata({ ref: 'TempoTraceAttributeIntValue' }),
)

export type TempoTraceAttributeIntValue = v.InferOutput<typeof TempoTraceAttributeIntValueSchema>

export const TempoTraceAttributeDoubleValueSchema = v.pipe(
  v.object({
    doubleValue: v.pipe(v.number(), v.description('The floating point value of the attribute')),
  }),
  v.metadata({ ref: 'TempoTraceAttributeDoubleValue' }),
)

export type TempoTraceAttributeDoubleValue = v.InferOutput<
  typeof TempoTraceAttributeDoubleValueSchema
>

export const TempoTraceAttributeBoolValueSchema = v.pipe(
  v.object({ boolValue: v.pipe(v.boolean(), v.description('The boolean value of the attribute')) }),
  v.metadata({ ref: 'TempoTraceAttributeBoolValue' }),
)

export type TempoTraceAttributeBoolValue = v.InferOutput<typeof TempoTraceAttributeBoolValueSchema>

export const TempoTraceAttributeArrayElementSchema = v.pipe(
  v.partial(
    v.object({
      stringValue: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('A string element in the array'),
      ),
      intValue: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('An integer element in the array'),
      ),
      doubleValue: v.pipe(
        v.union([v.number(), v.null()]),
        v.description('A floating point element in the array'),
      ),
      boolValue: v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('A boolean element in the array'),
      ),
    }),
  ),
  v.metadata({ ref: 'TempoTraceAttributeArrayElement' }),
)

export type TempoTraceAttributeArrayElement = v.InferOutput<
  typeof TempoTraceAttributeArrayElementSchema
>

export const TempoTraceAttributeArrayContainerSchema = v.pipe(
  v.partial(
    v.object({
      values: v.pipe(
        v.array(TempoTraceAttributeArrayElementSchema),
        v.description('The values of the array'),
      ),
    }),
  ),
  v.metadata({ ref: 'TempoTraceAttributeArrayContainer' }),
)

export type TempoTraceAttributeArrayContainer = v.InferOutput<
  typeof TempoTraceAttributeArrayContainerSchema
>

export const TempoTraceAttributeArrayValueSchema = v.pipe(
  v.object({
    arrayValue: v.pipe(
      TempoTraceAttributeArrayContainerSchema,
      v.description('The array value of the attribute'),
    ),
  }),
  v.metadata({ ref: 'TempoTraceAttributeArrayValue' }),
)

export type TempoTraceAttributeArrayValue = v.InferOutput<
  typeof TempoTraceAttributeArrayValueSchema
>

export const TempoTraceAttributeSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('The key of the attribute')),
    value: v.pipe(
      v.union([
        TempoTraceAttributeStringValueSchema,
        TempoTraceAttributeIntValueSchema,
        TempoTraceAttributeDoubleValueSchema,
        TempoTraceAttributeBoolValueSchema,
        TempoTraceAttributeArrayValueSchema,
      ]),
      v.description('The value of the attribute'),
    ),
  }),
  v.metadata({ ref: 'TempoTraceAttribute' }),
)

export type TempoTraceAttribute = v.InferOutput<typeof TempoTraceAttributeSchema>

export const TempoTraceResourceSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.array(TempoTraceAttributeSchema),
        v.description('The attributes of the resource'),
      ),
    }),
  ),
  v.metadata({ ref: 'TempoTraceResource' }),
)

export type TempoTraceResource = v.InferOutput<typeof TempoTraceResourceSchema>

export const TempoTraceScopeSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.description('The name of the span')) }),
  v.metadata({ ref: 'TempoTraceScope' }),
)

export type TempoTraceScope = v.InferOutput<typeof TempoTraceScopeSchema>

export const TempoTraceScopeKindSchema = v.pipe(
  v.picklist(['SPAN_KIND_INTERNAL', 'SPAN_KIND_SERVER', 'SPAN_KIND_CLIENT']),
  v.metadata({ ref: 'TempoTraceScopeKind' }),
)

export type TempoTraceScopeKind = v.InferOutput<typeof TempoTraceScopeKindSchema>

export const TempoTraceEventSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the event')),
    timeUnixNano: v.pipe(v.string(), v.description('The time of the event in Unix nano')),
    attributes: v.optional(
      v.pipe(v.array(TempoTraceAttributeSchema), v.description('The attributes of the event')),
    ),
  }),
  v.metadata({ ref: 'TempoTraceEvent' }),
)

export type TempoTraceEvent = v.InferOutput<typeof TempoTraceEventSchema>

export const TempoTraceSpanSchema = v.pipe(
  v.object({
    traceId: v.pipe(v.string(), v.description('The trace ID of the scope')),
    spanId: v.pipe(v.string(), v.description('The span ID of the scope')),
    parentSpanId: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('The parent span ID of the scope')),
    ),
    name: v.pipe(v.string(), v.description('The name of the scope')),
    kind: v.pipe(TempoTraceScopeKindSchema, v.description('The kind of the scope')),
    startTimeUnixNano: v.pipe(
      v.string(),
      v.description('The start time of the scope in Unix nano'),
    ),
    endTimeUnixNano: v.pipe(v.string(), v.description('The end time of the scope in Unix nano')),
    attributes: v.optional(
      v.pipe(v.array(TempoTraceAttributeSchema), v.description('The attributes of the scope')),
    ),
    events: v.optional(
      v.pipe(v.array(TempoTraceEventSchema), v.description('The events of the scope')),
    ),
  }),
  v.metadata({ ref: 'TempoTraceSpan' }),
)

export type TempoTraceSpan = v.InferOutput<typeof TempoTraceSpanSchema>

export const TempoTraceScopeSpanSchema = v.pipe(
  v.object({
    scope: v.pipe(TempoTraceScopeSchema, v.description('The scope of the span')),
    spans: v.optional(
      v.pipe(v.array(TempoTraceSpanSchema), v.description('The spans of the scope')),
    ),
  }),
  v.metadata({ ref: 'TempoTraceScopeSpan' }),
)

export type TempoTraceScopeSpan = v.InferOutput<typeof TempoTraceScopeSpanSchema>

export const TempoTraceBatchSchema = v.pipe(
  v.object({
    resource: v.pipe(TempoTraceResourceSchema, v.description('The resource of the batch')),
    scopeSpans: v.optional(
      v.pipe(v.array(TempoTraceScopeSpanSchema), v.description('The spans of the scope')),
    ),
  }),
  v.metadata({ ref: 'TempoTraceBatch' }),
)

export type TempoTraceBatch = v.InferOutput<typeof TempoTraceBatchSchema>

export const TempoGetTraceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batches: v.pipe(v.array(TempoTraceBatchSchema), v.description('The batches of the trace')),
      }),
    ),
    v.description(
      'Trace response in OpenTelemetry format.\n\nThis is the unified trace format used across all trace providers (Tempo, ClickHouse, etc.).\nRegardless of the underlying backend, all trace data is normalized to this Tempo-compatible\nOpenTelemetry format to ensure consistency in the API response structure.',
    ),
  ),
  v.metadata({ ref: 'TempoGetTraceResponse' }),
)

export type TempoGetTraceResponse = v.InferOutput<typeof TempoGetTraceResponseSchema>

export const TimeSeriesMetricSchema = v.pipe(
  v.pipe(
    v.object({
      value: v.array(
        v.tuple([
          v.pipe(v.number(), v.integer()),
          v.union([v.pipe(v.number(), v.integer()), v.number()]),
        ]),
      ),
    }),
    v.description('Time-series metric with timestamp-value pairs.'),
  ),
  v.metadata({ ref: 'TimeSeriesMetric' }),
)

export type TimeSeriesMetric = v.InferOutput<typeof TimeSeriesMetricSchema>

export const UpdateDefinitionSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the update')),
    description: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Description of the update')),
    ),
    input_schema: v.pipe(v.any(), v.description("Input JSON schema of the update's model")),
    output_schema: v.optional(
      v.pipe(
        v.union([v.any(), v.null()]),
        v.description("Output JSON schema of the update's model"),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateDefinition' }),
)

export type UpdateDefinition = v.InferOutput<typeof UpdateDefinitionSchema>

export const WorkflowsWorkerSpecUpdateSchema = v.pipe(
  v.partial(
    v.object({
      github_url: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
        ),
      ),
      repository_url: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "Rebuild the worker from this repository, on GitHub or the git server, dropping 'archive_id'.",
        ),
      ),
      revision: v.union([v.string(), v.null()]),
      archive_id: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          "Rebuild the worker from this archive, dropping 'repository_url' and 'revision'. Sending 'repository_url' instead moves it back to a repository.",
        ),
      ),
      backend_spec: v.pipe(
        v.union([DeploymentMistralCloudBackendSpecSchema, v.null()]),
        v.description('Backend-specific configuration for the Mistral Cloud backend.'),
      ),
      requested_roles: v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description(
          'The complete workspace-role set after the update, beyond `workflow_executor`. Replaces the current roles; omit it to leave them unchanged, send an empty list to drop all extras. Granted only if the deploying user holds them.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'WorkflowsWorkerSpecUpdate' }),
)

export type WorkflowsWorkerSpecUpdate = v.InferOutput<typeof WorkflowsWorkerSpecUpdateSchema>

export const UpdateDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      spec: v.union([WorkflowsWorkerSpecUpdateSchema, v.null()]),
      resources: v.union([DeploymentResourceConfigUpdateSchema, v.null()]),
    }),
  ),
  v.metadata({ ref: 'UpdateDeploymentRequest' }),
)

export type UpdateDeploymentRequest = v.InferOutput<typeof UpdateDeploymentRequestSchema>

export const UpdateInvocationBodySchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the update to request')),
    input: v.optional(
      v.pipe(
        v.union([NetworkEncodedInputSchema, v.any(), v.null()]),
        v.description('Input data for the update, matching its schema'),
      ),
    ),
    call_context: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.record(
              v.string(),
              v.union([
                v.boolean(),
                v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(-9007199254740991),
                  v.maxValue(9007199254740991),
                ),
                v.pipe(v.string(), v.regex(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
              ]),
            ),
            v.check((input) =>
              Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateInvocationBody' }),
)

export type UpdateInvocationBody = v.InferOutput<typeof UpdateInvocationBodySchema>

export const UpdateWorkflowResponseSchema = v.pipe(
  v.object({
    update_name: v.string(),
    result: v.pipe(v.any(), v.description('The result of the Update workflow call')),
  }),
  v.metadata({ ref: 'UpdateWorkflowResponse' }),
)

export type UpdateWorkflowResponse = v.InferOutput<typeof UpdateWorkflowResponseSchema>

export const WorkflowTypeSchema = v.pipe(v.literal('code'), v.metadata({ ref: 'WorkflowType' }))

export type WorkflowType = v.InferOutput<typeof WorkflowTypeSchema>

export const WorkflowSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the workflow'),
    ),
    name: v.pipe(v.string(), v.description('Name of the workflow')),
    display_name: v.pipe(v.string(), v.description('Display name of the workflow')),
    type: v.pipe(WorkflowTypeSchema, v.description('Type of the workflow')),
    description: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Description of the workflow')),
    ),
    customer_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Customer ID of the workflow'),
    ),
    workspace_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Workspace ID of the workflow'),
    ),
    shared_namespace: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')",
        ),
      ),
    ),
    available_in_chat_assistant: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the workflow is available in chat assistant'),
    ),
    is_technical: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the workflow is technical (e.g. SDK-managed)'),
    ),
    archived: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the workflow is archived'),
    ),
    tags: v.optional(
      v.pipe(v.array(v.string()), v.description('Tags for filtering and discovery')),
    ),
  }),
  v.metadata({ ref: 'Workflow' }),
)

export type Workflow = v.InferOutput<typeof WorkflowSchema>

export const WorkflowArchiveResponseSchema = v.pipe(
  v.object({ workflow: v.pipe(WorkflowSchema, v.description('The workflow spec')) }),
  v.metadata({ ref: 'WorkflowArchiveResponse' }),
)

export type WorkflowArchiveResponse = v.InferOutput<typeof WorkflowArchiveResponseSchema>

export const WorkflowMetadataSchema = v.pipe(
  v.partial(
    v.object({
      shared_namespace: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Namespace for shared workflows, None if user-owned'),
      ),
    }),
  ),
  v.metadata({ ref: 'WorkflowMetadata' }),
)

export type WorkflowMetadata = v.InferOutput<typeof WorkflowMetadataSchema>

export const WorkflowBasicDefinitionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the workflow')),
    display_name: v.pipe(v.string(), v.description('The display name of the workflow')),
    description: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('A description of the workflow')),
    ),
    metadata: v.optional(v.pipe(WorkflowMetadataSchema, v.description('Workflow metadata'))),
    archived: v.pipe(v.boolean(), v.description('Whether the workflow is archived')),
    tags: v.optional(v.pipe(v.array(v.string()), v.description('Workflow tags'))),
  }),
  v.metadata({ ref: 'WorkflowBasicDefinition' }),
)

export type WorkflowBasicDefinition = v.InferOutput<typeof WorkflowBasicDefinitionSchema>

export const WorkflowBulkArchiveRequestSchema = v.pipe(
  v.object({
    workflow_ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.maxLength(100),
      ),
      v.description('List of workflow IDs to archive'),
    ),
  }),
  v.metadata({ ref: 'WorkflowBulkArchiveRequest' }),
)

export type WorkflowBulkArchiveRequest = v.InferOutput<typeof WorkflowBulkArchiveRequestSchema>

export const WorkflowBulkErrorSchema = v.pipe(
  v.object({
    workflow_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The requested workflow ID'),
    ),
    workflow: v.optional(
      v.pipe(v.union([WorkflowSchema, v.null()]), v.description('The workflow, if found')),
    ),
    message: v.pipe(v.string(), v.description('Error message describing why the operation failed')),
  }),
  v.metadata({ ref: 'WorkflowBulkError' }),
)

export type WorkflowBulkError = v.InferOutput<typeof WorkflowBulkErrorSchema>

export const WorkflowBulkArchiveResponseSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.array(WorkflowSchema),
      v.description('Workflows that were successfully archived or were already archived'),
    ),
    errored: v.optional(
      v.pipe(
        v.array(WorkflowBulkErrorSchema),
        v.description('Workflows that could not be archived and the corresponding error messages'),
      ),
    ),
  }),
  v.metadata({ ref: 'WorkflowBulkArchiveResponse' }),
)

export type WorkflowBulkArchiveResponse = v.InferOutput<typeof WorkflowBulkArchiveResponseSchema>

export const WorkflowBulkUnarchiveRequestSchema = v.pipe(
  v.object({
    workflow_ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.maxLength(100),
      ),
      v.description('List of workflow IDs to unarchive'),
    ),
  }),
  v.metadata({ ref: 'WorkflowBulkUnarchiveRequest' }),
)

export type WorkflowBulkUnarchiveRequest = v.InferOutput<typeof WorkflowBulkUnarchiveRequestSchema>

export const WorkflowBulkUnarchiveResponseSchema = v.pipe(
  v.object({
    unarchived: v.pipe(
      v.array(WorkflowSchema),
      v.description('Workflows that were successfully unarchived or were already unarchived'),
    ),
    errored: v.optional(
      v.pipe(
        v.array(WorkflowBulkErrorSchema),
        v.description(
          'Workflows that could not be unarchived and the corresponding error messages',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'WorkflowBulkUnarchiveResponse' }),
)

export type WorkflowBulkUnarchiveResponse = v.InferOutput<
  typeof WorkflowBulkUnarchiveResponseSchema
>

export const WorkflowCodeDefinitionSchema = v.pipe(
  v.object({
    input_schema: v.pipe(v.any(), v.description("Input schema of the workflow's run method")),
    output_schema: v.optional(
      v.pipe(
        v.union([v.any(), v.null()]),
        v.description("Output schema of the workflow's run method"),
      ),
    ),
    signals: v.optional(
      v.pipe(
        v.array(SignalDefinitionSchema),
        v.description('Signal handlers defined by the workflow'),
      ),
    ),
    queries: v.optional(
      v.pipe(
        v.array(QueryDefinitionSchema),
        v.description('Query handlers defined by the workflow'),
      ),
    ),
    updates: v.optional(
      v.pipe(
        v.array(UpdateDefinitionSchema),
        v.description('Update handlers defined by the workflow'),
      ),
    ),
    enforce_determinism: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the workflow enforces deterministic execution'),
    ),
    on_behalf_of: v.pipe(
      v.optional(v.boolean(), false),
      v.description("Whether the workflow must run associated to a user's identity"),
    ),
    execution_timeout: v.optional(
      v.pipe(
        v.number(),
        v.description('Maximum total execution time including retries and continue-as-new'),
      ),
    ),
    plugin_metadata: v.optional(
      v.pipe(
        v.union([v.any(), v.null()]),
        v.description('Plugin-specific metadata (e.g. connector declarations)'),
      ),
    ),
  }),
  v.metadata({ ref: 'WorkflowCodeDefinition' }),
)

export type WorkflowCodeDefinition = v.InferOutput<typeof WorkflowCodeDefinitionSchema>

export const WorkflowEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'WorkflowEventType' }),
)

export type WorkflowEventType = v.InferOutput<typeof WorkflowEventTypeSchema>

export const WorkflowExecutionStatusSchema = v.pipe(
  v.picklist([
    'RUNNING',
    'COMPLETED',
    'FAILED',
    'CANCELED',
    'TERMINATED',
    'CONTINUED_AS_NEW',
    'TIMED_OUT',
    'RETRYING_AFTER_ERROR',
  ]),
  v.metadata({ ref: 'WorkflowExecutionStatus' }),
)

export type WorkflowExecutionStatus = v.InferOutput<typeof WorkflowExecutionStatusSchema>

export const WorkflowExecutionWithoutResultResponseSchema = v.pipe(
  v.object({
    workflow_name: v.pipe(v.string(), v.description('The name of the workflow')),
    workflow_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('The ID of the workflow'),
      ),
    ),
    deployment_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The name of the deployment that ran this execution'),
      ),
    ),
    execution_id: v.pipe(v.string(), v.description('The ID of the workflow execution')),
    parent_execution_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The parent execution ID of the workflow execution'),
      ),
    ),
    root_execution_id: v.pipe(
      v.string(),
      v.description('The root execution ID of the workflow execution'),
    ),
    run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The unique run identifier (database UUID)'),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The ID of the user who triggered the execution'),
      ),
    ),
    status: v.pipe(
      v.union([WorkflowExecutionStatusSchema, v.null()]),
      v.description('The status of the workflow execution'),
    ),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start time of the workflow execution'),
    ),
    end_time: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('The end time of the workflow execution, if available'),
    ),
    total_duration_ms: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('The total duration of the trace in milliseconds'),
      ),
    ),
  }),
  v.metadata({ ref: 'WorkflowExecutionWithoutResultResponse' }),
)

export type WorkflowExecutionWithoutResultResponse = v.InferOutput<
  typeof WorkflowExecutionWithoutResultResponseSchema
>

export const WorkflowExecutionListResponseSchema = v.pipe(
  v.pipe(
    v.object({
      executions: v.pipe(
        v.array(WorkflowExecutionWithoutResultResponseSchema),
        v.description('A list of workflow executions'),
      ),
      next_page_token: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Token to use for fetching the next page of results. Null if this is the last page.',
          ),
        ),
      ),
    }),
    v.description(
      'Deprecated: use WorkflowRunListResponse instead. Will be removed in the next major version.',
    ),
  ),
  v.metadata({ ref: 'WorkflowExecutionListResponse' }),
)

export type WorkflowExecutionListResponse = v.InferOutput<
  typeof WorkflowExecutionListResponseSchema
>

export const WorkflowExecutionTraceSummaryAttributesValuesSchema = v.pipe(
  v.union([
    v.string(),
    v.pipe(v.number(), v.integer()),
    v.number(),
    v.boolean(),
    v.array(v.any()),
    v.null(),
  ]),
  v.metadata({ ref: 'WorkflowExecutionTraceSummaryAttributesValues' }),
)

export type WorkflowExecutionTraceSummaryAttributesValues = v.InferOutput<
  typeof WorkflowExecutionTraceSummaryAttributesValuesSchema
>

export const WorkflowExecutionProgressTraceEventSchema = v.pipe(
  v.object({
    type: v.optional(EventTypeSchema, 'EVENT_PROGRESS'),
    name: v.pipe(v.string(), v.description('Name of the event')),
    id: v.pipe(v.string(), v.description('The ID of the event')),
    timestamp_unix_nano: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp of the event in nanoseconds since the Unix epoch'),
    ),
    attributes: v.pipe(
      v.record(v.string(), WorkflowExecutionTraceSummaryAttributesValuesSchema),
      v.description('The attributes of the event'),
    ),
    internal: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the event is internal'),
    ),
    status: v.pipe(
      v.optional(EventProgressStatusSchema, 'RUNNING'),
      v.description('The progress message'),
    ),
    start_time_unix_ms: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The start time of the event in milliseconds since the Unix epoch'),
    ),
    end_time_unix_ms: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('The end time of the event in milliseconds since the Unix epoch'),
      ),
    ),
    error: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('The error message, if any')),
    ),
  }),
  v.metadata({ ref: 'WorkflowExecutionProgressTraceEvent' }),
)

export type WorkflowExecutionProgressTraceEvent = v.InferOutput<
  typeof WorkflowExecutionProgressTraceEventSchema
>

export const WorkflowExecutionRequestSchema = v.pipe(
  v.object({
    execution_id: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()]),
        v.description(
          'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
        ),
      ),
    ),
    input: v.optional(
      v.pipe(
        v.union([v.any(), v.partial(v.object({})), v.null()]),
        v.description(
          "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
        ),
      ),
    ),
    wait_for_result: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If true, wait for the workflow to complete and return the result directly.'),
    ),
    timeout_seconds: v.optional(
      v.pipe(
        v.union([v.number(), v.null()]),
        v.description('Maximum time to wait for completion when wait_for_result is true.'),
      ),
    ),
    custom_tracing_attributes: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
    force_new_trace: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
      ),
    ),
    traceparent: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
        ),
      ),
    ),
    extensions: v.optional(
      v.pipe(
        v.union([v.any(), v.null()]),
        v.description(
          'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
        ),
      ),
    ),
    call_context: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.record(
              v.string(),
              v.union([
                v.boolean(),
                v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(-9007199254740991),
                  v.maxValue(9007199254740991),
                ),
                v.pipe(v.string(), v.regex(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
              ]),
            ),
            v.check((input) =>
              Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        ),
      ),
    ),
    task_queue: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Deprecated. Use deployment_name instead.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    deployment_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Name of the deployment to route this execution to'),
      ),
    ),
  }),
  v.metadata({ ref: 'WorkflowExecutionRequest' }),
)

export type WorkflowExecutionRequest = v.InferOutput<typeof WorkflowExecutionRequestSchema>

export const WorkflowExecutionResponseSchema = v.pipe(
  v.object({
    workflow_name: v.pipe(v.string(), v.description('The name of the workflow')),
    workflow_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('The ID of the workflow'),
      ),
    ),
    deployment_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The name of the deployment that ran this execution'),
      ),
    ),
    execution_id: v.pipe(v.string(), v.description('The ID of the workflow execution')),
    parent_execution_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The parent execution ID of the workflow execution'),
      ),
    ),
    root_execution_id: v.pipe(
      v.string(),
      v.description('The root execution ID of the workflow execution'),
    ),
    run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The unique run identifier (database UUID)'),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The ID of the user who triggered the execution'),
      ),
    ),
    status: v.pipe(
      v.union([WorkflowExecutionStatusSchema, v.null()]),
      v.description('The status of the workflow execution'),
    ),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start time of the workflow execution'),
    ),
    end_time: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('The end time of the workflow execution, if available'),
    ),
    total_duration_ms: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('The total duration of the trace in milliseconds'),
      ),
    ),
    result: v.pipe(
      v.union([v.any(), v.null()]),
      v.description('The result of the workflow execution, if available'),
    ),
    search_keys: v.optional(
      v.pipe(
        v.union([v.record(v.string(), v.union([v.string(), v.null()])), v.null()]),
        v.description(
          "The execution's search keys (metadata), if requested via include_search_keys.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'WorkflowExecutionResponse' }),
)

export type WorkflowExecutionResponse = v.InferOutput<typeof WorkflowExecutionResponseSchema>

export const WorkflowExecutionSyncResponseSchema = v.pipe(
  v.pipe(
    v.object({
      workflow_name: v.pipe(v.string(), v.description('Name of the workflow that was executed')),
      execution_id: v.pipe(v.string(), v.description('ID of the workflow execution')),
      result: v.pipe(v.any(), v.description('The result of the workflow execution')),
    }),
    v.description('Response model for synchronous workflow execution'),
  ),
  v.metadata({ ref: 'WorkflowExecutionSyncResponse' }),
)

export type WorkflowExecutionSyncResponse = v.InferOutput<
  typeof WorkflowExecutionSyncResponseSchema
>

export const WorkflowExecutionTraceEventSchema = v.pipe(
  v.object({
    type: v.optional(EventTypeSchema, 'EVENT'),
    name: v.pipe(v.string(), v.description('Name of the event')),
    id: v.pipe(v.string(), v.description('The ID of the event')),
    timestamp_unix_nano: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp of the event in nanoseconds since the Unix epoch'),
    ),
    attributes: v.pipe(
      v.record(v.string(), WorkflowExecutionTraceSummaryAttributesValuesSchema),
      v.description('The attributes of the event'),
    ),
    internal: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the event is internal'),
    ),
  }),
  v.metadata({ ref: 'WorkflowExecutionTraceEvent' }),
)

export type WorkflowExecutionTraceEvent = v.InferOutput<typeof WorkflowExecutionTraceEventSchema>

export const WorkflowExecutionTraceEventsResponseSchema = v.pipe(
  v.object({
    workflow_name: v.pipe(v.string(), v.description('The name of the workflow')),
    workflow_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('The ID of the workflow'),
      ),
    ),
    deployment_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The name of the deployment that ran this execution'),
      ),
    ),
    execution_id: v.pipe(v.string(), v.description('The ID of the workflow execution')),
    parent_execution_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The parent execution ID of the workflow execution'),
      ),
    ),
    root_execution_id: v.pipe(
      v.string(),
      v.description('The root execution ID of the workflow execution'),
    ),
    run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The unique run identifier (database UUID)'),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The ID of the user who triggered the execution'),
      ),
    ),
    status: v.pipe(
      v.union([WorkflowExecutionStatusSchema, v.null()]),
      v.description('The status of the workflow execution'),
    ),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start time of the workflow execution'),
    ),
    end_time: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('The end time of the workflow execution, if available'),
    ),
    total_duration_ms: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('The total duration of the trace in milliseconds'),
      ),
    ),
    result: v.pipe(
      v.union([v.any(), v.null()]),
      v.description('The result of the workflow execution, if available'),
    ),
    search_keys: v.optional(
      v.pipe(
        v.union([v.record(v.string(), v.union([v.string(), v.null()])), v.null()]),
        v.description(
          "The execution's search keys (metadata), if requested via include_search_keys.",
        ),
      ),
    ),
    events: v.optional(
      v.pipe(
        v.array(
          v.union([WorkflowExecutionTraceEventSchema, WorkflowExecutionProgressTraceEventSchema]),
        ),
        v.description('The events of the workflow execution'),
      ),
    ),
  }),
  v.metadata({ ref: 'WorkflowExecutionTraceEventsResponse' }),
)

export type WorkflowExecutionTraceEventsResponse = v.InferOutput<
  typeof WorkflowExecutionTraceEventsResponseSchema
>

export const WorkflowExecutionTraceOTelResponseSchema = v.pipe(
  v.object({
    workflow_name: v.pipe(v.string(), v.description('The name of the workflow')),
    workflow_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('The ID of the workflow'),
      ),
    ),
    deployment_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The name of the deployment that ran this execution'),
      ),
    ),
    execution_id: v.pipe(v.string(), v.description('The ID of the workflow execution')),
    parent_execution_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The parent execution ID of the workflow execution'),
      ),
    ),
    root_execution_id: v.pipe(
      v.string(),
      v.description('The root execution ID of the workflow execution'),
    ),
    run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The unique run identifier (database UUID)'),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The ID of the user who triggered the execution'),
      ),
    ),
    status: v.pipe(
      v.union([WorkflowExecutionStatusSchema, v.null()]),
      v.description('The status of the workflow execution'),
    ),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start time of the workflow execution'),
    ),
    end_time: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('The end time of the workflow execution, if available'),
    ),
    total_duration_ms: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('The total duration of the trace in milliseconds'),
      ),
    ),
    result: v.pipe(
      v.union([v.any(), v.null()]),
      v.description('The result of the workflow execution, if available'),
    ),
    search_keys: v.optional(
      v.pipe(
        v.union([v.record(v.string(), v.union([v.string(), v.null()])), v.null()]),
        v.description(
          "The execution's search keys (metadata), if requested via include_search_keys.",
        ),
      ),
    ),
    data_source: v.pipe(v.string(), v.description('The data source of the trace')),
    otel_trace_id: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('The ID of the trace')),
    ),
    otel_trace_data: v.optional(
      v.pipe(
        v.union([TempoGetTraceResponseSchema, v.null()]),
        v.description('The raw OpenTelemetry trace data'),
      ),
    ),
  }),
  v.metadata({ ref: 'WorkflowExecutionTraceOTelResponse' }),
)

export type WorkflowExecutionTraceOTelResponse = v.InferOutput<
  typeof WorkflowExecutionTraceOTelResponseSchema
>

type WorkflowExecutionTraceSummarySpanType = {
  span_id: string
  name: string
  start_time_unix_nano: number
  end_time_unix_nano: number | null
  attributes: {
    [key: string]: v.InferOutput<typeof WorkflowExecutionTraceSummaryAttributesValuesSchema>
  }
  events: v.InferOutput<typeof WorkflowExecutionTraceEventSchema>[]
  children?: WorkflowExecutionTraceSummarySpanType[] | undefined
}

export const WorkflowExecutionTraceSummarySpanSchema: v.GenericSchema<WorkflowExecutionTraceSummarySpanType> =
  v.pipe(
    v.object({
      span_id: v.pipe(v.string(), v.description('The ID of the span')),
      name: v.pipe(v.string(), v.description('The name of the span')),
      start_time_unix_nano: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The start time of the span in nanoseconds since the Unix epoch'),
      ),
      end_time_unix_nano: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('The end time of the span in nanoseconds since the Unix epoch'),
      ),
      attributes: v.pipe(
        v.record(v.string(), WorkflowExecutionTraceSummaryAttributesValuesSchema),
        v.description('The attributes of the span'),
      ),
      events: v.pipe(
        v.array(WorkflowExecutionTraceEventSchema),
        v.description('The events of the span'),
      ),
      children: v.optional(
        v.pipe(
          v.array(v.lazy(() => WorkflowExecutionTraceSummarySpanSchema)),
          v.description('The child spans of the span'),
        ),
      ),
    }),
    v.metadata({ ref: 'WorkflowExecutionTraceSummarySpan' }),
  )

export type WorkflowExecutionTraceSummarySpan = v.InferOutput<
  typeof WorkflowExecutionTraceSummarySpanSchema
>

export const WorkflowExecutionTraceSummaryResponseSchema = v.pipe(
  v.object({
    workflow_name: v.pipe(v.string(), v.description('The name of the workflow')),
    workflow_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('The ID of the workflow'),
      ),
    ),
    deployment_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The name of the deployment that ran this execution'),
      ),
    ),
    execution_id: v.pipe(v.string(), v.description('The ID of the workflow execution')),
    parent_execution_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The parent execution ID of the workflow execution'),
      ),
    ),
    root_execution_id: v.pipe(
      v.string(),
      v.description('The root execution ID of the workflow execution'),
    ),
    run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The unique run identifier (database UUID)'),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The ID of the user who triggered the execution'),
      ),
    ),
    status: v.pipe(
      v.union([WorkflowExecutionStatusSchema, v.null()]),
      v.description('The status of the workflow execution'),
    ),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start time of the workflow execution'),
    ),
    end_time: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('The end time of the workflow execution, if available'),
    ),
    total_duration_ms: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('The total duration of the trace in milliseconds'),
      ),
    ),
    result: v.pipe(
      v.union([v.any(), v.null()]),
      v.description('The result of the workflow execution, if available'),
    ),
    search_keys: v.optional(
      v.pipe(
        v.union([v.record(v.string(), v.union([v.string(), v.null()])), v.null()]),
        v.description(
          "The execution's search keys (metadata), if requested via include_search_keys.",
        ),
      ),
    ),
    span_tree: v.optional(
      v.pipe(
        v.union([WorkflowExecutionTraceSummarySpanSchema, v.null()]),
        v.description('The root span of the trace'),
      ),
    ),
  }),
  v.metadata({ ref: 'WorkflowExecutionTraceSummaryResponse' }),
)

export type WorkflowExecutionTraceSummaryResponse = v.InferOutput<
  typeof WorkflowExecutionTraceSummaryResponseSchema
>

export const WorkflowWithWorkerStatusSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the workflow'),
    ),
    name: v.pipe(v.string(), v.description('Name of the workflow')),
    display_name: v.pipe(v.string(), v.description('Display name of the workflow')),
    type: v.pipe(WorkflowTypeSchema, v.description('Type of the workflow')),
    description: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Description of the workflow')),
    ),
    customer_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Customer ID of the workflow'),
    ),
    workspace_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Workspace ID of the workflow'),
    ),
    shared_namespace: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')",
        ),
      ),
    ),
    available_in_chat_assistant: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the workflow is available in chat assistant'),
    ),
    is_technical: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the workflow is technical (e.g. SDK-managed)'),
    ),
    archived: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the workflow is archived'),
    ),
    tags: v.optional(
      v.pipe(v.array(v.string()), v.description('Tags for filtering and discovery')),
    ),
    active: v.pipe(v.boolean(), v.description('Whether the workflow is active')),
  }),
  v.metadata({ ref: 'WorkflowWithWorkerStatus' }),
)

export type WorkflowWithWorkerStatus = v.InferOutput<typeof WorkflowWithWorkerStatusSchema>

export const WorkflowGetResponseSchema = v.pipe(
  v.object({
    workflow: v.pipe(WorkflowWithWorkerStatusSchema, v.description('The workflow spec')),
  }),
  v.metadata({ ref: 'WorkflowGetResponse' }),
)

export type WorkflowGetResponse = v.InferOutput<typeof WorkflowGetResponseSchema>

export const WorkflowListResponseSchema = v.pipe(
  v.object({
    workflows: v.pipe(v.array(WorkflowBasicDefinitionSchema), v.description('A list of workflows')),
    next_cursor: v.union([v.string(), v.null()]),
  }),
  v.metadata({ ref: 'WorkflowListResponse' }),
)

export type WorkflowListResponse = v.InferOutput<typeof WorkflowListResponseSchema>

export const WorkflowMetricsSchema = v.pipe(
  v.pipe(
    v.object({
      execution_count: ScalarMetricSchema,
      success_count: ScalarMetricSchema,
      error_count: ScalarMetricSchema,
      average_latency_ms: ScalarMetricSchema,
      latency_over_time: TimeSeriesMetricSchema,
      retry_rate: v.pipe(
        ScalarMetricSchema,
        v.description('Deprecated, always -1. Never measured retries; use error_count instead.'),
        v.metadata({ deprecated: true }),
      ),
    }),
    v.description(
      'Complete metrics for a specific workflow.\n\nThis type combines all metric categories.',
    ),
  ),
  v.metadata({ ref: 'WorkflowMetrics' }),
)

export type WorkflowMetrics = v.InferOutput<typeof WorkflowMetricsSchema>

export const WorkflowRegistrationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the workflow registration'),
    ),
    deployment_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    task_queue: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    definition: WorkflowCodeDefinitionSchema,
    workflow_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Workflow ID of the workflow'),
    ),
    workflow: v.optional(
      v.pipe(
        v.union([WorkflowSchema, v.null()]),
        v.description('Workflow of the workflow registration'),
      ),
    ),
    deployment_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Name of the deployment this registration belongs to'),
      ),
    ),
    compatible_with_chat_assistant: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the workflow is compatible with chat assistant'),
    ),
  }),
  v.metadata({ ref: 'WorkflowRegistration' }),
)

export type WorkflowRegistration = v.InferOutput<typeof WorkflowRegistrationSchema>

export const WorkflowRegistrationWithWorkerStatusSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the workflow registration'),
    ),
    deployment_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    task_queue: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Deprecated. Use deployment_name instead. Will be removed in a future release.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    definition: WorkflowCodeDefinitionSchema,
    workflow_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Workflow ID of the workflow'),
    ),
    workflow: v.optional(
      v.pipe(
        v.union([WorkflowSchema, v.null()]),
        v.description('Workflow of the workflow registration'),
      ),
    ),
    deployment_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Name of the deployment this registration belongs to'),
      ),
    ),
    compatible_with_chat_assistant: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the workflow is compatible with chat assistant'),
    ),
    active: v.pipe(v.boolean(), v.description('Whether the workflow registration is active')),
  }),
  v.metadata({ ref: 'WorkflowRegistrationWithWorkerStatus' }),
)

export type WorkflowRegistrationWithWorkerStatus = v.InferOutput<
  typeof WorkflowRegistrationWithWorkerStatusSchema
>

export const WorkflowRegistrationGetResponseSchema = v.pipe(
  v.object({
    workflow_registration: v.pipe(
      WorkflowRegistrationWithWorkerStatusSchema,
      v.description('The workflow registration'),
    ),
    workflow_version: v.pipe(
      WorkflowRegistrationWithWorkerStatusSchema,
      v.description('Deprecated: use workflow_registration'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'WorkflowRegistrationGetResponse' }),
)

export type WorkflowRegistrationGetResponse = v.InferOutput<
  typeof WorkflowRegistrationGetResponseSchema
>

export const WorkflowRegistrationListResponseSchema = v.pipe(
  v.object({
    workflow_registrations: v.pipe(
      v.array(WorkflowRegistrationSchema),
      v.description('A list of workflow registrations'),
    ),
    next_cursor: v.union([v.string(), v.null()]),
    workflow_versions: v.pipe(
      v.array(WorkflowRegistrationSchema),
      v.description('Deprecated: use workflow_registrations'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'WorkflowRegistrationListResponse' }),
)

export type WorkflowRegistrationListResponse = v.InferOutput<
  typeof WorkflowRegistrationListResponseSchema
>

export const WorkflowScheduleListResponseSchema = v.pipe(
  v.object({
    schedules: v.pipe(
      v.array(ScheduleDefinitionOutputSchema),
      v.description('A list of workflow schedules'),
    ),
    next_page_token: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Token for the next page of results')),
    ),
  }),
  v.metadata({ ref: 'WorkflowScheduleListResponse' }),
)

export type WorkflowScheduleListResponse = v.InferOutput<typeof WorkflowScheduleListResponseSchema>

export const WorkflowSchedulePauseRequestSchema = v.pipe(
  v.partial(
    v.object({
      note: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Optional note recorded in Temporal when pausing or resuming a schedule'),
      ),
    }),
  ),
  v.metadata({ ref: 'WorkflowSchedulePauseRequest' }),
)

export type WorkflowSchedulePauseRequest = v.InferOutput<typeof WorkflowSchedulePauseRequestSchema>

export const WorkflowScheduleRequestSchema = v.pipe(
  v.object({
    schedule: v.pipe(ScheduleDefinitionSchema, v.description('The schedule definition')),
    workflow_registration_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('The ID of the workflow registration to schedule'),
      ),
    ),
    workflow_version_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Deprecated: use workflow_registration_id'),
      ),
    ),
    workflow_identifier: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The name or ID of the workflow to schedule'),
      ),
    ),
    workflow_task_queue: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Deprecated. Use deployment_name instead.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Allows you to specify a custom schedule ID. If not provided, a random ID will be generated.',
        ),
      ),
    ),
    deployment_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Name of the deployment to route this schedule to'),
      ),
    ),
  }),
  v.metadata({ ref: 'WorkflowScheduleRequest' }),
)

export type WorkflowScheduleRequest = v.InferOutput<typeof WorkflowScheduleRequestSchema>

export const WorkflowScheduleResponseSchema = v.pipe(
  v.object({ schedule_id: v.pipe(v.string(), v.description('The ID of the schedule')) }),
  v.metadata({ ref: 'WorkflowScheduleResponse' }),
)

export type WorkflowScheduleResponse = v.InferOutput<typeof WorkflowScheduleResponseSchema>

export const WorkflowScheduleTriggerRequestSchema = v.pipe(
  v.partial(
    v.object({
      overlap: v.pipe(
        v.union([ScheduleOverlapPolicySchema, v.null()]),
        v.description('Optional overlap policy override to use for the immediate trigger.'),
      ),
    }),
  ),
  v.metadata({ ref: 'WorkflowScheduleTriggerRequest' }),
)

export type WorkflowScheduleTriggerRequest = v.InferOutput<
  typeof WorkflowScheduleTriggerRequestSchema
>

export const WorkflowScheduleUpdateRequestSchema = v.pipe(
  v.object({
    schedule: v.pipe(
      PartialScheduleDefinitionSchema,
      v.description(
        'Partial schedule definition to update. Unset fields preserve existing values.',
      ),
    ),
  }),
  v.metadata({ ref: 'WorkflowScheduleUpdateRequest' }),
)

export type WorkflowScheduleUpdateRequest = v.InferOutput<
  typeof WorkflowScheduleUpdateRequestSchema
>

export const WorkflowTagsAddRequestSchema = v.pipe(
  v.object({
    tags: v.pipe(
      v.array(v.string()),
      v.description('Tags to add to the workflow. Existing tags are kept.'),
    ),
  }),
  v.metadata({ ref: 'WorkflowTagsAddRequest' }),
)

export type WorkflowTagsAddRequest = v.InferOutput<typeof WorkflowTagsAddRequestSchema>

export const WorkflowUnarchiveResponseSchema = v.pipe(
  v.object({ workflow: v.pipe(WorkflowSchema, v.description('The workflow spec')) }),
  v.metadata({ ref: 'WorkflowUnarchiveResponse' }),
)

export type WorkflowUnarchiveResponse = v.InferOutput<typeof WorkflowUnarchiveResponseSchema>

export const WorkflowUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      display_name: v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(128)), v.null()]),
        v.description('New display name value'),
      ),
      description: v.pipe(v.union([v.string(), v.null()]), v.description('New description value')),
      available_in_chat_assistant: v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('Whether to make the workflow available in the chat assistant'),
      ),
      tags: v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('New tags. Replaces the existing tag list.'),
      ),
    }),
  ),
  v.metadata({ ref: 'WorkflowUpdateRequest' }),
)

export type WorkflowUpdateRequest = v.InferOutput<typeof WorkflowUpdateRequestSchema>

export const WorkflowUpdateResponseSchema = v.pipe(
  v.object({ workflow: v.pipe(WorkflowSchema, v.description('Updated workflow')) }),
  v.metadata({ ref: 'WorkflowUpdateResponse' }),
)

export type WorkflowUpdateResponse = v.InferOutput<typeof WorkflowUpdateResponseSchema>

export const StreamErrorSchema = v.pipe(
  v.object({ error: v.string(), reason: v.string() }),
  v.metadata({ ref: 'StreamError' }),
)

export type StreamError = v.InferOutput<typeof StreamErrorSchema>

export const AcceptedDocumentResponseSchema = v.pipe(
  v.object({
    status: v.optional(v.literal('accepted'), 'accepted'),
    position: v.pipe(v.number(), v.integer()),
    document_id: v.string(),
    chunk_count: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'AcceptedDocumentResponse' }),
)

export type AcceptedDocumentResponse = v.InferOutput<typeof AcceptedDocumentResponseSchema>

export const EqualSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('equal'), 'equal'),
      field: v.string(),
      value: v.union([
        v.pipe(v.number(), v.integer()),
        v.number(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.string(),
      ]),
    }),
    v.description('Field equals a scalar value.'),
  ),
  v.metadata({ ref: 'Equal' }),
)

export type Equal = v.InferOutput<typeof EqualSchema>

export const RangeSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('range'), 'range'),
      field: v.string(),
      gt: v.optional(
        v.union([
          v.pipe(v.number(), v.integer()),
          v.number(),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      gte: v.optional(
        v.union([
          v.pipe(v.number(), v.integer()),
          v.number(),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      lt: v.optional(
        v.union([
          v.pipe(v.number(), v.integer()),
          v.number(),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      lte: v.optional(
        v.union([
          v.pipe(v.number(), v.integer()),
          v.number(),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
    }),
    v.description(
      'Check that the given field falls in a range.\n\nRequires at least one operator.',
    ),
  ),
  v.metadata({ ref: 'Range' }),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const InSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('in'), 'in'),
      field: v.string(),
      values: v.array(
        v.union([
          v.pipe(v.number(), v.integer()),
          v.number(),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.string(),
        ]),
      ),
    }),
    v.description('Field is one of a set of values.'),
  ),
  v.metadata({ ref: 'In' }),
)

export type In = v.InferOutput<typeof InSchema>

type AndType = {
  type?: 'and' | undefined
  matches: (
    | AndType
    | v.InferOutput<typeof OrSchema>
    | v.InferOutput<typeof NotSchema>
    | v.InferOutput<typeof EqualSchema>
    | v.InferOutput<typeof RangeSchema>
    | v.InferOutput<typeof InSchema>
  )[]
}

export const AndSchema: v.GenericSchema<AndType> = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('and'), 'and'),
      matches: v.array(
        v.union([
          v.intersect([v.lazy(() => AndSchema), v.object({ type: v.literal('and') })]),
          v.intersect([v.lazy(() => OrSchema), v.object({ type: v.literal('or') })]),
          v.intersect([v.lazy(() => NotSchema), v.object({ type: v.literal('not') })]),
          v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
          v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
          v.intersect([InSchema, v.object({ type: v.literal('in') })]),
        ]),
      ),
    }),
    v.description('Conjunction: rows must match every sub-filter.'),
  ),
  v.metadata({ ref: 'And' }),
)

export type And = v.InferOutput<typeof AndSchema>

type OrType = {
  type?: 'or' | undefined
  matches: (
    | v.InferOutput<typeof AndSchema>
    | OrType
    | v.InferOutput<typeof NotSchema>
    | v.InferOutput<typeof EqualSchema>
    | v.InferOutput<typeof RangeSchema>
    | v.InferOutput<typeof InSchema>
  )[]
}

export const OrSchema: v.GenericSchema<OrType> = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('or'), 'or'),
      matches: v.array(
        v.union([
          v.intersect([v.lazy(() => AndSchema), v.object({ type: v.literal('and') })]),
          v.intersect([v.lazy(() => OrSchema), v.object({ type: v.literal('or') })]),
          v.intersect([v.lazy(() => NotSchema), v.object({ type: v.literal('not') })]),
          v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
          v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
          v.intersect([InSchema, v.object({ type: v.literal('in') })]),
        ]),
      ),
    }),
    v.description('Disjunction: rows must match at least one sub-filter.'),
  ),
  v.metadata({ ref: 'Or' }),
)

export type Or = v.InferOutput<typeof OrSchema>

type NotType = {
  type?: 'not' | undefined
  match:
    | v.InferOutput<typeof AndSchema>
    | v.InferOutput<typeof OrSchema>
    | NotType
    | v.InferOutput<typeof EqualSchema>
    | v.InferOutput<typeof RangeSchema>
    | v.InferOutput<typeof InSchema>
}

export const NotSchema: v.GenericSchema<NotType> = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.literal('not'), 'not'),
      match: v.union([
        v.intersect([v.lazy(() => AndSchema), v.object({ type: v.literal('and') })]),
        v.intersect([v.lazy(() => OrSchema), v.object({ type: v.literal('or') })]),
        v.intersect([v.lazy(() => NotSchema), v.object({ type: v.literal('not') })]),
        v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
        v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
        v.intersect([InSchema, v.object({ type: v.literal('in') })]),
      ]),
    }),
    v.description('Negate a filter: rows must not match.'),
  ),
  v.metadata({ ref: 'Not' }),
)

export type Not = v.InferOutput<typeof NotSchema>

export const BoolArrayFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('bool[]'), 'bool[]'),
  }),
  v.metadata({ ref: 'BoolArrayFieldDefinition' }),
)

export type BoolArrayFieldDefinition = v.InferOutput<typeof BoolArrayFieldDefinitionSchema>

export const BoolFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('bool'), 'bool'),
  }),
  v.metadata({ ref: 'BoolFieldDefinition' }),
)

export type BoolFieldDefinition = v.InferOutput<typeof BoolFieldDefinitionSchema>

export const CreateIngestionPipelineConfigurationRequestSchema = v.pipe(
  v.object({
    name: v.string(),
    pipeline_composition: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
  }),
  v.metadata({ ref: 'CreateIngestionPipelineConfigurationRequest' }),
)

export type CreateIngestionPipelineConfigurationRequest = v.InferOutput<
  typeof CreateIngestionPipelineConfigurationRequestSchema
>

export const TextFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), true),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('text'), 'text'),
  }),
  v.metadata({ ref: 'TextFieldDefinition' }),
)

export type TextFieldDefinition = v.InferOutput<typeof TextFieldDefinitionSchema>

export const KeywordFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), true),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('keyword'), 'keyword'),
  }),
  v.metadata({ ref: 'KeywordFieldDefinition' }),
)

export type KeywordFieldDefinition = v.InferOutput<typeof KeywordFieldDefinitionSchema>

export const IntFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('int'), 'int'),
  }),
  v.metadata({ ref: 'IntFieldDefinition' }),
)

export type IntFieldDefinition = v.InferOutput<typeof IntFieldDefinitionSchema>

export const LongFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('long'), 'long'),
  }),
  v.metadata({ ref: 'LongFieldDefinition' }),
)

export type LongFieldDefinition = v.InferOutput<typeof LongFieldDefinitionSchema>

export const FloatFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('float'), 'float'),
  }),
  v.metadata({ ref: 'FloatFieldDefinition' }),
)

export type FloatFieldDefinition = v.InferOutput<typeof FloatFieldDefinitionSchema>

export const TimestampFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('timestamp'), 'timestamp'),
  }),
  v.metadata({ ref: 'TimestampFieldDefinition' }),
)

export type TimestampFieldDefinition = v.InferOutput<typeof TimestampFieldDefinitionSchema>

export const JsonFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('json'), 'json'),
  }),
  v.metadata({ ref: 'JsonFieldDefinition' }),
)

export type JsonFieldDefinition = v.InferOutput<typeof JsonFieldDefinitionSchema>

export const DenseVectorFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), true),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('dense_vector'), 'dense_vector'),
  }),
  v.metadata({ ref: 'DenseVectorFieldDefinition' }),
)

export type DenseVectorFieldDefinition = v.InferOutput<typeof DenseVectorFieldDefinitionSchema>

export const TextArrayFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('text[]'), 'text[]'),
  }),
  v.metadata({ ref: 'TextArrayFieldDefinition' }),
)

export type TextArrayFieldDefinition = v.InferOutput<typeof TextArrayFieldDefinitionSchema>

export const KeywordArrayFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('keyword[]'), 'keyword[]'),
  }),
  v.metadata({ ref: 'KeywordArrayFieldDefinition' }),
)

export type KeywordArrayFieldDefinition = v.InferOutput<typeof KeywordArrayFieldDefinitionSchema>

export const IntArrayFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('int[]'), 'int[]'),
  }),
  v.metadata({ ref: 'IntArrayFieldDefinition' }),
)

export type IntArrayFieldDefinition = v.InferOutput<typeof IntArrayFieldDefinitionSchema>

export const LongArrayFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('long[]'), 'long[]'),
  }),
  v.metadata({ ref: 'LongArrayFieldDefinition' }),
)

export type LongArrayFieldDefinition = v.InferOutput<typeof LongArrayFieldDefinitionSchema>

export const FloatArrayFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('float[]'), 'float[]'),
  }),
  v.metadata({ ref: 'FloatArrayFieldDefinition' }),
)

export type FloatArrayFieldDefinition = v.InferOutput<typeof FloatArrayFieldDefinitionSchema>

export const TimestampArrayFieldDefinitionSchema = v.pipe(
  v.strictObject({
    indexed: v.optional(v.boolean(), false),
    required: v.optional(v.boolean(), false),
    system: v.optional(v.boolean(), false),
    default: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('timestamp[]'), 'timestamp[]'),
  }),
  v.metadata({ ref: 'TimestampArrayFieldDefinition' }),
)

export type TimestampArrayFieldDefinition = v.InferOutput<
  typeof TimestampArrayFieldDefinitionSchema
>

export const ManagedIndexFieldsSchema = v.pipe(
  v.strictObject({
    document_fields: v.optional(
      v.record(
        v.string(),
        v.union([
          v.intersect([TextFieldDefinitionSchema, v.object({ type: v.literal('text') })]),
          v.intersect([KeywordFieldDefinitionSchema, v.object({ type: v.literal('keyword') })]),
          v.intersect([IntFieldDefinitionSchema, v.object({ type: v.literal('int') })]),
          v.intersect([LongFieldDefinitionSchema, v.object({ type: v.literal('long') })]),
          v.intersect([FloatFieldDefinitionSchema, v.object({ type: v.literal('float') })]),
          v.intersect([BoolFieldDefinitionSchema, v.object({ type: v.literal('bool') })]),
          v.intersect([TimestampFieldDefinitionSchema, v.object({ type: v.literal('timestamp') })]),
          v.intersect([JsonFieldDefinitionSchema, v.object({ type: v.literal('json') })]),
          v.intersect([
            DenseVectorFieldDefinitionSchema,
            v.object({ type: v.literal('dense_vector') }),
          ]),
          v.intersect([TextArrayFieldDefinitionSchema, v.object({ type: v.literal('text[]') })]),
          v.intersect([
            KeywordArrayFieldDefinitionSchema,
            v.object({ type: v.literal('keyword[]') }),
          ]),
          v.intersect([IntArrayFieldDefinitionSchema, v.object({ type: v.literal('int[]') })]),
          v.intersect([LongArrayFieldDefinitionSchema, v.object({ type: v.literal('long[]') })]),
          v.intersect([FloatArrayFieldDefinitionSchema, v.object({ type: v.literal('float[]') })]),
          v.intersect([BoolArrayFieldDefinitionSchema, v.object({ type: v.literal('bool[]') })]),
          v.intersect([
            TimestampArrayFieldDefinitionSchema,
            v.object({ type: v.literal('timestamp[]') }),
          ]),
        ]),
      ),
      {},
    ),
    chunk_fields: v.optional(
      v.record(
        v.string(),
        v.union([
          v.intersect([TextFieldDefinitionSchema, v.object({ type: v.literal('text') })]),
          v.intersect([KeywordFieldDefinitionSchema, v.object({ type: v.literal('keyword') })]),
          v.intersect([IntFieldDefinitionSchema, v.object({ type: v.literal('int') })]),
          v.intersect([LongFieldDefinitionSchema, v.object({ type: v.literal('long') })]),
          v.intersect([FloatFieldDefinitionSchema, v.object({ type: v.literal('float') })]),
          v.intersect([BoolFieldDefinitionSchema, v.object({ type: v.literal('bool') })]),
          v.intersect([TimestampFieldDefinitionSchema, v.object({ type: v.literal('timestamp') })]),
          v.intersect([JsonFieldDefinitionSchema, v.object({ type: v.literal('json') })]),
          v.intersect([
            DenseVectorFieldDefinitionSchema,
            v.object({ type: v.literal('dense_vector') }),
          ]),
          v.intersect([TextArrayFieldDefinitionSchema, v.object({ type: v.literal('text[]') })]),
          v.intersect([
            KeywordArrayFieldDefinitionSchema,
            v.object({ type: v.literal('keyword[]') }),
          ]),
          v.intersect([IntArrayFieldDefinitionSchema, v.object({ type: v.literal('int[]') })]),
          v.intersect([LongArrayFieldDefinitionSchema, v.object({ type: v.literal('long[]') })]),
          v.intersect([FloatArrayFieldDefinitionSchema, v.object({ type: v.literal('float[]') })]),
          v.intersect([BoolArrayFieldDefinitionSchema, v.object({ type: v.literal('bool[]') })]),
          v.intersect([
            TimestampArrayFieldDefinitionSchema,
            v.object({ type: v.literal('timestamp[]') }),
          ]),
        ]),
      ),
      {},
    ),
  }),
  v.metadata({ ref: 'ManagedIndexFields' }),
)

export type ManagedIndexFields = v.InferOutput<typeof ManagedIndexFieldsSchema>

export const VectorDTypeSchema = v.pipe(
  v.picklist(['float16', 'float32']),
  v.metadata({ ref: 'VectorDType' }),
)

export type VectorDType = v.InferOutput<typeof VectorDTypeSchema>

export const DistanceMetricSchema = v.pipe(
  v.picklist(['cosine', 'inner_product', 'l2']),
  v.metadata({ ref: 'DistanceMetric' }),
)

export type DistanceMetric = v.InferOutput<typeof DistanceMetricSchema>

export const MistralEmbeddingModelSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('mistral'), 'mistral'),
    name: v.string(),
    dtype: v.optional(VectorDTypeSchema, 'float16'),
    dimensions: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4096)),
    distance_metric: v.optional(DistanceMetricSchema, 'cosine'),
  }),
  v.metadata({ ref: 'MistralEmbeddingModel' }),
)

export type MistralEmbeddingModel = v.InferOutput<typeof MistralEmbeddingModelSchema>

export const CustomEmbeddingModelSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('custom'), 'custom'),
    name: v.string(),
    dtype: v.optional(VectorDTypeSchema, 'float16'),
    dimensions: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4096)),
    distance_metric: v.optional(DistanceMetricSchema, 'cosine'),
  }),
  v.metadata({ ref: 'CustomEmbeddingModel' }),
)

export type CustomEmbeddingModel = v.InferOutput<typeof CustomEmbeddingModelSchema>

export const ManagedIndexConfigSchema = v.pipe(
  v.strictObject({
    embedding: v.union([
      v.intersect([MistralEmbeddingModelSchema, v.object({ type: v.literal('mistral') })]),
      v.intersect([CustomEmbeddingModelSchema, v.object({ type: v.literal('custom') })]),
    ]),
  }),
  v.metadata({ ref: 'ManagedIndexConfig' }),
)

export type ManagedIndexConfig = v.InferOutput<typeof ManagedIndexConfigSchema>

export const CreateManagedIndexRequestSchema = v.pipe(
  v.strictObject({
    name: v.string(),
    schema: v.optional(ManagedIndexFieldsSchema),
    config: ManagedIndexConfigSchema,
  }),
  v.metadata({ ref: 'CreateManagedIndexRequest' }),
)

export type CreateManagedIndexRequest = v.InferOutput<typeof CreateManagedIndexRequestSchema>

export const DeleteDocumentsRequestSchema = v.pipe(
  v.strictObject({ document_ids: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)) }),
  v.metadata({ ref: 'DeleteDocumentsRequest' }),
)

export type DeleteDocumentsRequest = v.InferOutput<typeof DeleteDocumentsRequestSchema>

export const DeleteDocumentsResponseSchema = v.pipe(
  v.object({ deleted_document_ids: v.array(v.string()), missing: v.array(v.string()) }),
  v.metadata({ ref: 'DeleteDocumentsResponse' }),
)

export type DeleteDocumentsResponse = v.InferOutput<typeof DeleteDocumentsResponseSchema>

export const ManagedIndexStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['provisioning', 'ready', 'failed', 'deleting']),
    v.description('Lifecycle of an index. Derived, not stored -- see ``managed_index_from_row``.'),
  ),
  v.metadata({ ref: 'ManagedIndexStatus' }),
)

export type ManagedIndexStatus = v.InferOutput<typeof ManagedIndexStatusSchema>

export const DeleteManagedIndexResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
      status: ManagedIndexStatusSchema,
    }),
    v.description('Wire representation returned when an index is deleted (id, name, status).'),
  ),
  v.metadata({ ref: 'DeleteManagedIndexResponse' }),
)

export type DeleteManagedIndexResponse = v.InferOutput<typeof DeleteManagedIndexResponseSchema>

export const DocumentFieldErrorResponseSchema = v.pipe(
  v.pipe(
    v.object({
      location: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
      type: v.string(),
      message: v.string(),
    }),
    v.description('A single field-level validation failure within a rejected document.'),
  ),
  v.metadata({ ref: 'DocumentFieldErrorResponse' }),
)

export type DocumentFieldErrorResponse = v.InferOutput<typeof DocumentFieldErrorResponseSchema>

export const EmbeddingMismatchResponseSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('embedding_mismatch'), 'embedding_mismatch'),
    expected: v.pipe(v.number(), v.integer()),
    received: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'EmbeddingMismatchResponse' }),
)

export type EmbeddingMismatchResponse = v.InferOutput<typeof EmbeddingMismatchResponseSchema>

export const SummaryStatusSchema = v.pipe(
  v.picklist(['handwritten', 'generated', 'generated_confirmed']),
  v.metadata({ ref: 'SummaryStatus' }),
)

export type SummaryStatus = v.InferOutput<typeof SummaryStatusSchema>

export const GetSummaryResponseSummarySchema = v.pipe(
  v.object({ content: v.string(), status: SummaryStatusSchema, translated: v.boolean() }),
  v.metadata({ ref: 'GetSummaryResponseSummary' }),
)

export type GetSummaryResponseSummary = v.InferOutput<typeof GetSummaryResponseSummarySchema>

export const GrepModeSchema = v.pipe(
  v.picklist(['phrase', 'term']),
  v.metadata({ ref: 'GrepMode' }),
)

export type GrepMode = v.InferOutput<typeof GrepModeSchema>

export const GrepRequestSchema = v.pipe(
  v.strictObject({
    source_id: v.string(),
    pattern: v.string(),
    mode: v.optional(GrepModeSchema, 'phrase'),
    top_k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 5),
    content_type: v.optional(v.string(), 'content'),
  }),
  v.metadata({ ref: 'GrepRequest' }),
)

export type GrepRequest = v.InferOutput<typeof GrepRequestSchema>

export const IncorrectFieldTypeResponseSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('incorrect_field_type'), 'incorrect_field_type'),
    name: v.string(),
    expected_type: v.string(),
    received_type: v.string(),
  }),
  v.metadata({ ref: 'IncorrectFieldTypeResponse' }),
)

export type IncorrectFieldTypeResponse = v.InferOutput<typeof IncorrectFieldTypeResponseSchema>

export const IngestDocumentsRequestSchema = v.pipe(
  v.strictObject({ documents: v.pipe(v.array(v.any()), v.minLength(1), v.maxLength(100)) }),
  v.metadata({ ref: 'IngestDocumentsRequest' }),
)

export type IngestDocumentsRequest = v.InferOutput<typeof IngestDocumentsRequestSchema>

export const RejectedDocumentResponseSchema = v.pipe(
  v.object({
    status: v.optional(v.literal('rejected'), 'rejected'),
    position: v.pipe(v.number(), v.integer()),
    errors: v.array(DocumentFieldErrorResponseSchema),
  }),
  v.metadata({ ref: 'RejectedDocumentResponse' }),
)

export type RejectedDocumentResponse = v.InferOutput<typeof RejectedDocumentResponseSchema>

export const IngestDocumentsResponseSchema = v.pipe(
  v.object({
    accepted: v.pipe(v.number(), v.integer()),
    rejected: v.pipe(v.number(), v.integer()),
    results: v.array(
      v.union([
        v.intersect([AcceptedDocumentResponseSchema, v.object({ status: v.literal('accepted') })]),
        v.intersect([RejectedDocumentResponseSchema, v.object({ status: v.literal('rejected') })]),
      ]),
    ),
  }),
  v.metadata({ ref: 'IngestDocumentsResponse' }),
)

export type IngestDocumentsResponse = v.InferOutput<typeof IngestDocumentsResponseSchema>

export const IngestionPipelineConfigurationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    author_id: v.string(),
    name: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    modified_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    last_run_time: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    last_run_chunks_count: v.pipe(v.number(), v.integer()),
    total_chunks_count: v.pipe(v.number(), v.integer()),
    pipeline_composition: v.union([v.record(v.string(), v.string()), v.null()]),
  }),
  v.metadata({ ref: 'IngestionPipelineConfiguration' }),
)

export type IngestionPipelineConfiguration = v.InferOutput<
  typeof IngestionPipelineConfigurationSchema
>

export const KeywordRetrieverSchema = v.pipe(
  v.pipe(
    v.object({
      top_k: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 20),
      type: v.optional(v.literal('keyword'), 'keyword'),
      query: v.pipe(
        v.string(),
        v.description(
          'The query string from which to match keywords: at most 20 whitespace-separated words.',
        ),
      ),
      operator: v.optional(v.picklist(['or', 'and']), 'or'),
      filter: v.optional(
        v.union([
          v.union([
            v.intersect([AndSchema, v.object({ type: v.literal('and') })]),
            v.intersect([OrSchema, v.object({ type: v.literal('or') })]),
            v.intersect([NotSchema, v.object({ type: v.literal('not') })]),
            v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
            v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
            v.intersect([InSchema, v.object({ type: v.literal('in') })]),
          ]),
          v.null(),
        ]),
      ),
      field: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description(
      'Retrieve document chunks with similar keywords to the given query.\n\nUses the default settings for the index on the field.',
    ),
  ),
  v.metadata({ ref: 'KeywordRetriever' }),
)

export type KeywordRetriever = v.InferOutput<typeof KeywordRetrieverSchema>

export const ManagedIndexResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
      creator_id: v.string(),
      status: ManagedIndexStatusSchema,
      status_message: v.optional(v.union([v.string(), v.null()])),
      schema: ManagedIndexFieldsSchema,
      config: ManagedIndexConfigSchema,
      created_at: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      modified_at: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
    }),
    v.description('Wire representation of a managed index (decoupled from the domain model).'),
  ),
  v.metadata({ ref: 'ManagedIndexResponse' }),
)

export type ManagedIndexResponse = v.InferOutput<typeof ManagedIndexResponseSchema>

export const ListManagedIndexesResponseSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.array(ManagedIndexResponseSchema),
      next_page_token: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Paginated list of managed indexes.'),
  ),
  v.metadata({ ref: 'ListManagedIndexesResponse' }),
)

export type ListManagedIndexesResponse = v.InferOutput<typeof ListManagedIndexesResponseSchema>

export const MaxCandidatesTooSmallResponseSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('max_candidates_too_small'), 'max_candidates_too_small'),
    max_candidates: v.pipe(v.number(), v.integer()),
    top_k: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'MaxCandidatesTooSmallResponse' }),
)

export type MaxCandidatesTooSmallResponse = v.InferOutput<
  typeof MaxCandidatesTooSmallResponseSchema
>

export const MissingEmbeddingResponseSchema = v.pipe(
  v.object({ type: v.optional(v.literal('missing_embedding'), 'missing_embedding') }),
  v.metadata({ ref: 'MissingEmbeddingResponse' }),
)

export type MissingEmbeddingResponse = v.InferOutput<typeof MissingEmbeddingResponseSchema>

export const MissingFieldResponseSchema = v.pipe(
  v.object({ type: v.optional(v.literal('missing_field'), 'missing_field'), name: v.string() }),
  v.metadata({ ref: 'MissingFieldResponse' }),
)

export type MissingFieldResponse = v.InferOutput<typeof MissingFieldResponseSchema>

export const NavigationDirectionSchema = v.pipe(
  v.picklist(['next', 'previous']),
  v.metadata({ ref: 'NavigationDirection' }),
)

export type NavigationDirection = v.InferOutput<typeof NavigationDirectionSchema>

export const NavigateRequestSchema = v.pipe(
  v.strictObject({
    source_id: v.string(),
    start_offset: v.pipe(v.number(), v.integer()),
    end_offset: v.pipe(v.number(), v.integer()),
    direction: NavigationDirectionSchema,
    top_k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
    content_type: v.optional(v.string(), 'content'),
  }),
  v.metadata({ ref: 'NavigateRequest' }),
)

export type NavigateRequest = v.InferOutput<typeof NavigateRequestSchema>

export const NavigationChunkResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.string(),
      source_id: v.string(),
      locator: v.string(),
      start_offset: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      end_offset: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      chunk_type: v.string(),
      parent_ref: v.optional(v.union([v.string(), v.null()])),
      content: v.string(),
      metadata: v.optional(v.any()),
    }),
    v.description('Wire chunk for navigation: same atom fields as search, no rank fields.'),
  ),
  v.metadata({ ref: 'NavigationChunkResponse' }),
)

export type NavigationChunkResponse = v.InferOutput<typeof NavigationChunkResponseSchema>

export const NavigationResponseSchema = v.pipe(
  v.pipe(
    v.object({ chunks: v.array(NavigationChunkResponseSchema) }),
    v.description('Unranked chunk list in reading order (ascending start_offset).'),
  ),
  v.metadata({ ref: 'NavigationResponse' }),
)

export type NavigationResponse = v.InferOutput<typeof NavigationResponseSchema>

export const NearestNeighbourRetrieverSchema = v.pipe(
  v.pipe(
    v.object({
      top_k: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 20),
      type: v.optional(v.literal('nearest_neighbour'), 'nearest_neighbour'),
      query: v.optional(v.union([v.string(), v.null()])),
      query_embedding: v.optional(v.union([v.pipe(v.array(v.number()), v.minLength(1)), v.null()])),
      field: v.optional(v.union([v.string(), v.null()])),
      filter: v.optional(
        v.union([
          v.union([
            v.intersect([AndSchema, v.object({ type: v.literal('and') })]),
            v.intersect([OrSchema, v.object({ type: v.literal('or') })]),
            v.intersect([NotSchema, v.object({ type: v.literal('not') })]),
            v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
            v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
            v.intersect([InSchema, v.object({ type: v.literal('in') })]),
          ]),
          v.null(),
        ]),
      ),
      max_candidates: v.optional(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), v.null()]),
      ),
    }),
    v.description("Retrieve document chunks whose embeddings are closest to the query's."),
  ),
  v.metadata({ ref: 'NearestNeighbourRetriever' }),
)

export type NearestNeighbourRetriever = v.InferOutput<typeof NearestNeighbourRetrieverSchema>

export const RRFRetrieverSchema = v.pipe(
  v.pipe(
    v.object({
      top_k: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 20),
      type: v.optional(v.literal('rrf'), 'rrf'),
      retrievers: v.pipe(
        v.array(
          v.union([
            v.intersect([KeywordRetrieverSchema, v.object({ type: v.literal('keyword') })]),
            v.intersect([
              NearestNeighbourRetrieverSchema,
              v.object({ type: v.literal('nearest_neighbour') }),
            ]),
          ]),
        ),
        v.minLength(1),
        v.maxLength(4),
      ),
      weights: v.optional(v.union([v.array(v.number()), v.null()])),
      rank_constant: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 60),
      filter: v.optional(
        v.union([
          v.union([
            v.intersect([AndSchema, v.object({ type: v.literal('and') })]),
            v.intersect([OrSchema, v.object({ type: v.literal('or') })]),
            v.intersect([NotSchema, v.object({ type: v.literal('not') })]),
            v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
            v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
            v.intersect([InSchema, v.object({ type: v.literal('in') })]),
          ]),
          v.null(),
        ]),
      ),
    }),
    v.description('Fuse child retriever rankings via reciprocal rank fusion.'),
  ),
  v.metadata({ ref: 'RRFRetriever' }),
)

export type RRFRetriever = v.InferOutput<typeof RRFRetrieverSchema>

export const ReadRequestSchema = v.pipe(
  v.strictObject({
    source_id: v.string(),
    start_offset: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    end_offset: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    top_k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 20),
    content_type: v.optional(v.string(), 'content'),
  }),
  v.metadata({ ref: 'ReadRequest' }),
)

export type ReadRequest = v.InferOutput<typeof ReadRequestSchema>

export const SearchChunkResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.string(),
      source_id: v.string(),
      locator: v.string(),
      start_offset: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      end_offset: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      chunk_type: v.string(),
      parent_ref: v.optional(v.union([v.string(), v.null()])),
      content: v.string(),
      metadata: v.optional(v.any()),
    }),
    v.description('Wire chunk: atom fields plus any custom fields (via ``extra``).'),
  ),
  v.metadata({ ref: 'SearchChunkResponse' }),
)

export type SearchChunkResponse = v.InferOutput<typeof SearchChunkResponseSchema>

export const SearchHitResponseSchema = v.pipe(
  v.object({
    chunk: SearchChunkResponseSchema,
    score: v.number(),
    distance: v.optional(v.union([v.number(), v.null()])),
    index_name: v.string(),
  }),
  v.metadata({ ref: 'SearchHitResponse' }),
)

export type SearchHitResponse = v.InferOutput<typeof SearchHitResponseSchema>

export const SearchRequestSchema = v.pipe(
  v.object({
    retriever: v.union([
      v.intersect([KeywordRetrieverSchema, v.object({ type: v.literal('keyword') })]),
      v.intersect([
        NearestNeighbourRetrieverSchema,
        v.object({ type: v.literal('nearest_neighbour') }),
      ]),
      v.intersect([RRFRetrieverSchema, v.object({ type: v.literal('rrf') })]),
    ]),
  }),
  v.metadata({ ref: 'SearchRequest' }),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const SearchResponseSchema = v.pipe(
  v.object({ hits: v.array(SearchHitResponseSchema) }),
  v.metadata({ ref: 'SearchResponse' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const TopKTooLargeResponseSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('top_k_too_large'), 'top_k_too_large'),
    top_k: v.pipe(v.number(), v.integer()),
    limit: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'TopKTooLargeResponse' }),
)

export type TopKTooLargeResponse = v.InferOutput<typeof TopKTooLargeResponseSchema>

export const UpdateManagedIndexRequestSchema = v.pipe(
  v.pipe(
    v.strictObject({ schema: ManagedIndexFieldsSchema }),
    v.description(
      'The schema an index should have. Sent whole, not as a patch.\n\nNo ``config``: the embedding configuration is fixed at creation, so there is\nnothing for a caller to send back.',
    ),
  ),
  v.metadata({ ref: 'UpdateManagedIndexRequest' }),
)

export type UpdateManagedIndexRequest = v.InferOutput<typeof UpdateManagedIndexRequestSchema>

export const UpdateRunInfoSchema = v.pipe(
  v.object({
    execution_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    chunks_count: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  }),
  v.metadata({ ref: 'UpdateRunInfo' }),
)

export type UpdateRunInfo = v.InferOutput<typeof UpdateRunInfoSchema>

export const UpdateSummaryRequestSummarySchema = v.pipe(
  v.object({
    content: v.string(),
    status: v.picklist(['handwritten', 'generated_confirmed']),
    translated: v.boolean(),
  }),
  v.metadata({ ref: 'UpdateSummaryRequestSummary' }),
)

export type UpdateSummaryRequestSummary = v.InferOutput<typeof UpdateSummaryRequestSummarySchema>

export const TriggerActionTypeSchema = v.pipe(
  v.picklist(['start_workflow', 'build_app', 'deploy_app', 'start_agent_session']),
  v.metadata({ ref: 'TriggerActionType' }),
)

export type TriggerActionType = v.InferOutput<typeof TriggerActionTypeSchema>

export const TriggerHandlerSchema = v.pipe(
  v.picklist(['workflows', 'agents', 'spaces']),
  v.metadata({ ref: 'TriggerHandler' }),
)

export type TriggerHandler = v.InferOutput<typeof TriggerHandlerSchema>

export const TriggerStatusValueSchema = v.pipe(
  v.picklist(['SUBMITTED', 'SUBMISSION_FAILED', 'TRIGGERED', 'TRIGGER_FAILED', 'SKIPPED']),
  v.metadata({ ref: 'TriggerStatusValue' }),
)

export type TriggerStatusValue = v.InferOutput<typeof TriggerStatusValueSchema>

export const TriggersOwnerTypeSchema = v.pipe(
  v.picklist(['workspace', 'user']),
  v.metadata({ ref: 'TriggersOwnerType' }),
)

export type TriggersOwnerType = v.InferOutput<typeof TriggersOwnerTypeSchema>

export const WebhookProviderSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'WebhookProvider' }),
)

export type WebhookProvider = v.InferOutput<typeof WebhookProviderSchema>

export const WebhookSignatureEncodingSchema = v.pipe(
  v.picklist(['hex', 'base64']),
  v.metadata({ ref: 'WebhookSignatureEncoding' }),
)

export type WebhookSignatureEncoding = v.InferOutput<typeof WebhookSignatureEncodingSchema>

export const WebhookSignatureHashAlgorithmSchema = v.pipe(
  v.picklist(['sha256', 'sha1']),
  v.metadata({ ref: 'WebhookSignatureHashAlgorithm' }),
)

export type WebhookSignatureHashAlgorithm = v.InferOutput<
  typeof WebhookSignatureHashAlgorithmSchema
>

export const UserIdentityWorkspaceSchema = v.pipe(
  v.object({ id: v.string(), name: v.string() }),
  v.metadata({ ref: 'UserIdentityWorkspace' }),
)

export type UserIdentityWorkspace = v.InferOutput<typeof UserIdentityWorkspaceSchema>

export const UserIdentityOrganizationSchema = v.pipe(
  v.object({ id: v.string(), name: v.string() }),
  v.metadata({ ref: 'UserIdentityOrganization' }),
)

export type UserIdentityOrganization = v.InferOutput<typeof UserIdentityOrganizationSchema>

export const UserIdentityApiKeySchema = v.pipe(
  v.object({ id: v.string(), name: v.union([v.string(), v.null()]) }),
  v.metadata({ ref: 'UserIdentityApiKey' }),
)

export type UserIdentityApiKey = v.InferOutput<typeof UserIdentityApiKeySchema>

export const UserIdentitySchema = v.pipe(
  v.object({
    id: v.string(),
    email: v.union([v.string(), v.null()]),
    first_name: v.union([v.string(), v.null()]),
    last_name: v.union([v.string(), v.null()]),
    workspace: v.optional(v.union([UserIdentityWorkspaceSchema, v.null()])),
    organization: v.optional(v.union([UserIdentityOrganizationSchema, v.null()])),
    api_key: v.optional(v.union([UserIdentityApiKeySchema, v.null()])),
  }),
  v.metadata({ ref: 'UserIdentity' }),
)

export type UserIdentity = v.InferOutput<typeof UserIdentitySchema>

export const UserOrganizationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description("The organization's unique identifier."),
      v.metadata({ examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description("The organization's display name."),
      v.metadata({ examples: ['Acme Corp'] }),
    ),
  }),
  v.metadata({ ref: 'UserOrganization' }),
)

export type UserOrganization = v.InferOutput<typeof UserOrganizationSchema>

export const ListOrganizationsResponseSchema = v.pipe(
  v.object({
    organizations: v.pipe(
      v.array(UserOrganizationSchema),
      v.description('The organizations the authenticated user is a member of.'),
    ),
  }),
  v.metadata({ ref: 'ListOrganizationsResponse' }),
)

export type ListOrganizationsResponse = v.InferOutput<typeof ListOrganizationsResponseSchema>

export const UserWorkspaceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description("The workspace's unique identifier."),
      v.metadata({ examples: ['7f8e9d0c-1b2a-4c3d-8e9f-0a1b2c3d4e5f'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description("The workspace's display name."),
      v.metadata({ examples: ['production'] }),
    ),
    organization_id: v.pipe(
      v.string(),
      v.description('The identifier of the organization this workspace belongs to.'),
      v.metadata({ examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'] }),
    ),
  }),
  v.metadata({ ref: 'UserWorkspace' }),
)

export type UserWorkspace = v.InferOutput<typeof UserWorkspaceSchema>

export const ListWorkspacesResponseSchema = v.pipe(
  v.object({
    workspaces: v.pipe(
      v.array(UserWorkspaceSchema),
      v.description(
        'The workspaces the authenticated user is a member of, each tagged with the organization it belongs to.',
      ),
    ),
  }),
  v.metadata({ ref: 'ListWorkspacesResponse' }),
)

export type ListWorkspacesResponse = v.InferOutput<typeof ListWorkspacesResponseSchema>

export const WhoamiOrganizationSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description("The organization's unique identifier."),
        v.metadata({ examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The organization's display name."),
        v.metadata({ examples: ['Acme Corp'] }),
      ),
      org_tier: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            "The organization's billing tier (e.g. 'E' for Enterprise). Null when not set.",
          ),
          v.metadata({ examples: ['E', null] }),
        ),
      ),
      internal: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether this is a Mistral-internal organization.'),
        v.metadata({ examples: [false, true] }),
      ),
      kind: v.pipe(
        v.optional(v.string(), 'S'),
        v.description(
          "The organization kind (e.g. 'S' standard, 'C' company internal, 'D' dogfooding).",
        ),
        v.metadata({ examples: ['S', 'C'] }),
      ),
    }),
    v.description('Organization identity and context for the authenticated caller.'),
  ),
  v.metadata({ ref: 'WhoamiOrganization' }),
)

export type WhoamiOrganization = v.InferOutput<typeof WhoamiOrganizationSchema>

export const WhoamiUserPrincipalSchema = v.pipe(
  v.pipe(
    v.object({
      principal_type: v.pipe(
        v.optional(v.literal('user'), 'user'),
        v.description('Discriminator identifying a human user principal.'),
        v.metadata({ examples: ['user'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description("The user's unique identifier."),
        v.metadata({ examples: ['8f14e45f-ceea-4e0a-9b0e-8f7d3c2a1b4e'] }),
      ),
      email: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description("The user's email address, when known."),
          v.metadata({ examples: ['ada@example.com'] }),
        ),
      ),
      first_name: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description("The user's first name, when known."),
          v.metadata({ examples: ['Ada'] }),
        ),
      ),
      last_name: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description("The user's last name, when known."),
          v.metadata({ examples: ['Lovelace'] }),
        ),
      ),
    }),
    v.description(
      'Identity of a human user principal.\n\nCarries user-only fields. The ``principal_type`` discriminator makes this\nvariant mutually exclusive with the service-account variant, so a payload can\nnever carry both a user id and a service-account id.',
    ),
  ),
  v.metadata({ ref: 'WhoamiUserPrincipal' }),
)

export type WhoamiUserPrincipal = v.InferOutput<typeof WhoamiUserPrincipalSchema>

export const WhoamiServiceAccountPrincipalSchema = v.pipe(
  v.pipe(
    v.object({
      principal_type: v.pipe(
        v.optional(v.literal('service_account'), 'service_account'),
        v.description('Discriminator identifying a service-account principal.'),
        v.metadata({ examples: ['service_account'] }),
      ),
      service_account_id: v.pipe(
        v.string(),
        v.description("The service account's unique identifier."),
        v.metadata({ examples: ['3b241101-e2bb-4255-8caf-4136c566a962'] }),
      ),
      name: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description("The service account's display name, when known."),
          v.metadata({ examples: ['ci-deploy-bot'] }),
        ),
      ),
    }),
    v.description(
      "Identity of a service-account principal.\n\nCarries service-account-only fields. Service accounts have no user profile\n(no email or name of a person); ``name`` is the service account's own display\nname. Resolved independently of the authentication mechanism.",
    ),
  ),
  v.metadata({ ref: 'WhoamiServiceAccountPrincipal' }),
)

export type WhoamiServiceAccountPrincipal = v.InferOutput<
  typeof WhoamiServiceAccountPrincipalSchema
>

export const WhoamiResponseSchema = v.pipe(
  v.pipe(
    v.object({
      principal: v.pipe(
        v.union([
          v.intersect([WhoamiUserPrincipalSchema, v.object({ principal_type: v.literal('user') })]),
          v.intersect([
            WhoamiServiceAccountPrincipalSchema,
            v.object({ principal_type: v.literal('service_account') }),
          ]),
        ]),
        v.description('The authenticated principal: either a user or a service account.'),
      ),
      customer_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'The billing customer identifier from the authenticated session. Identifies the billing account, not the organization (organization.id); the IDs are not interchangeable. Null when no customer is selected.',
          ),
          v.metadata({ examples: ['3b241101-e2bb-4255-8caf-4136c566a962', null] }),
        ),
      ),
      organization: v.optional(
        v.pipe(
          v.union([WhoamiOrganizationSchema, v.null()]),
          v.description("The organization the caller's session is scoped to, when set."),
        ),
      ),
      workspace: v.optional(
        v.pipe(
          v.union([UserIdentityWorkspaceSchema, v.null()]),
          v.description("The workspace the caller's session is scoped to, when set."),
        ),
      ),
    }),
    v.description(
      'Principal-agnostic identity of the authenticated caller.\n\nSupersedes the user-centric ``/v1/users/me`` and ``/api/users/v2/me`` by\nresolving any principal (user or service account) through a single call. The\n``principal`` field is a discriminated union; the remaining fields are the\nshared session context and apply to either principal kind.',
    ),
  ),
  v.metadata({ ref: 'WhoamiResponse' }),
)

export type WhoamiResponse = v.InferOutput<typeof WhoamiResponseSchema>

export const AdminUsageQueryFilterSchema = v.pipe(
  v.object({
    field: v.pipe(
      v.picklist([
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
      ]),
      v.description('Usage dimension to filter.'),
      v.metadata({ examples: ['billing_metric'] }),
    ),
    operator: v.pipe(
      v.picklist(['is', 'is_not']),
      v.description('Whether rows must match or must not match the supplied values.'),
      v.metadata({ examples: ['is'] }),
    ),
    values: v.pipe(
      v.pipe(v.array(v.union([v.string(), v.null()])), v.minLength(1)),
      v.description('Accepted or excluded values. Use null to filter missing dimension values.'),
      v.metadata({ examples: [['mistral-large-latest']] }),
    ),
  }),
  v.metadata({ ref: 'AdminUsageQueryFilter' }),
)

export type AdminUsageQueryFilter = v.InferOutput<typeof AdminUsageQueryFilterSchema>

export const UsageQueryAggregatesOUTSchema = v.pipe(
  v.object({
    total_value: v.pipe(
      v.number(),
      v.description('Total usage value across all matching rows.'),
      v.metadata({ examples: [1500] }),
    ),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of matching usage records.'),
      v.metadata({ examples: [12] }),
    ),
    total_api_calls: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of distinct API calls.'),
      v.metadata({ examples: [10] }),
    ),
    customer_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of matching customers.'),
      v.metadata({ examples: [1] }),
    ),
    usage_type_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of matching usage types.'),
      v.metadata({ examples: [2] }),
    ),
  }),
  v.metadata({ ref: 'UsageQueryAggregatesOUT' }),
)

export type UsageQueryAggregatesOUT = v.InferOutput<typeof UsageQueryAggregatesOUTSchema>

export const UsageTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'The UsageType maps a recorded usage to a billable metric in Lago.\n\nFor example `UsageType.COMPLETION` maps to `api_tokens` in Lago. A new UsageType is billed only once it is added to\n`USAGE_TYPE_TO_LAGO_EVENT_TYPE_MAP` in kazekit.usage, which the job reporting the usage relies on. Types left out of\nit, such as `WORKFLOW_EXECUTIONS`, are recorded but not reported to Lago.',
    ),
  ),
  v.metadata({ ref: 'UsageType' }),
)

export type UsageType = v.InferOutput<typeof UsageTypeSchema>

export const UsageQueryINSchema = v.pipe(
  v.object({
    usage_type: v.optional(
      v.pipe(
        v.union([v.array(UsageTypeSchema), v.null()]),
        v.description('Usage event types to include.'),
        v.metadata({ examples: [['usage', 'ocr']] }),
      ),
    ),
    billing_metric: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Billing metric identifiers to include.'),
        v.metadata({ examples: [['mistral-large']] }),
      ),
    ),
    billing_display_name: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Customer-facing billing metric names to include.'),
        v.metadata({ examples: [['mistral-large-latest']] }),
      ),
    ),
    billing_group: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Billing metric components to include.'),
        v.metadata({ examples: [['input', 'output']] }),
      ),
    ),
    workspace_ids: v.optional(
      v.pipe(
        v.union([v.array(v.union([v.string(), v.null()])), v.null()]),
        v.description('Workspace IDs to include. Use null to include usage without a workspace.'),
        v.metadata({ examples: [['8b1f9229-42c0-4511-9d54-5f860f04d17a', null]] }),
      ),
    ),
    organization_id: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Organization IDs to include within the authenticated customer.'),
        v.metadata({ examples: [['82e9b991-90ed-4c5f-b8b4-b69141d41c84']] }),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('User IDs to include.'),
        v.metadata({ examples: [['7f8c8b54-bf28-470e-97ef-18d40d37e537']] }),
      ),
    ),
    service_account_id: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Service account IDs to include.'),
        v.metadata({ examples: [['3d77300f-67db-498b-98d2-e751635b4fcb']] }),
      ),
    ),
    api_key_id: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('API key IDs to include.'),
        v.metadata({ examples: [['b40f2e87-24f1-42ed-b196-f5e79203f989']] }),
      ),
    ),
    api_zone: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Inference regions to include.'),
        v.metadata({ examples: [['us', 'eu']] }),
      ),
    ),
    service_tier: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Service tiers to include.'),
        v.metadata({ examples: [['standard', 'priority']] }),
      ),
    ),
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Inclusive start of the usage interval.'),
      v.metadata({ examples: ['2026-08-01T00:00:00Z'] }),
    ),
    end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Exclusive end of the usage interval.'),
      v.metadata({ examples: ['2026-09-01T00:00:00Z'] }),
    ),
    filters: v.optional(
      v.pipe(
        v.union([v.array(AdminUsageQueryFilterSchema), v.null()]),
        v.description(
          'Additional inclusion or exclusion filters applied alongside the dimension fields.',
        ),
        v.metadata({
          examples: [
            [
              {
                field: 'billing_display_name',
                operator: 'is_not',
                values: ['mistral-small-latest'],
              },
            ],
          ],
        }),
      ),
    ),
    group_by: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.picklist([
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
          v.null(),
        ]),
        v.description('Dimensions used to group the returned usage rows.'),
        v.metadata({ examples: [['usage_type', 'billing_metric', 'billing_group']] }),
      ),
    ),
    time_bucket: v.optional(
      v.pipe(
        v.union([
          v.picklist([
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
          v.null(),
        ]),
        v.description('Time interval used to bucket grouped rows.'),
        v.metadata({ examples: ['day'] }),
      ),
    ),
    untracked: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description(
          'Filter by attribution status. Omit or use null to include both tracked and untracked usage.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000)), v.null()]),
        v.description('Maximum number of grouped rows to return.'),
        v.metadata({ examples: [1000] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100000)), v.null()]),
        v.description('Number of grouped rows to skip.'),
        v.metadata({ examples: [0] }),
      ),
    ),
    include_aggregates: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Return aggregates computed over the complete filtered result set.'),
      v.metadata({ examples: [true] }),
    ),
    include_nb_api_calls: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Include the number of distinct API calls in grouped rows and aggregates.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'UsageQueryIN' }),
)

export type UsageQueryIN = v.InferOutput<typeof UsageQueryINSchema>

export const UsageQueryParamsOUTSchema = v.pipe(
  v.object({
    usage_type: v.optional(
      v.pipe(
        v.union([v.array(UsageTypeSchema), v.null()]),
        v.description('Usage event types to include.'),
        v.metadata({ examples: [['usage', 'ocr']] }),
      ),
    ),
    billing_metric: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Billing metric identifiers to include.'),
        v.metadata({ examples: [['mistral-large']] }),
      ),
    ),
    billing_display_name: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Customer-facing billing metric names to include.'),
        v.metadata({ examples: [['mistral-large-latest']] }),
      ),
    ),
    billing_group: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Billing metric components to include.'),
        v.metadata({ examples: [['input', 'output']] }),
      ),
    ),
    workspace_ids: v.optional(
      v.pipe(
        v.union([v.array(v.union([v.string(), v.null()])), v.null()]),
        v.description('Workspace IDs to include. Use null to include usage without a workspace.'),
        v.metadata({ examples: [['8b1f9229-42c0-4511-9d54-5f860f04d17a', null]] }),
      ),
    ),
    organization_id: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Organization IDs to include within the authenticated customer.'),
        v.metadata({ examples: [['82e9b991-90ed-4c5f-b8b4-b69141d41c84']] }),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('User IDs to include.'),
        v.metadata({ examples: [['7f8c8b54-bf28-470e-97ef-18d40d37e537']] }),
      ),
    ),
    service_account_id: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Service account IDs to include.'),
        v.metadata({ examples: [['3d77300f-67db-498b-98d2-e751635b4fcb']] }),
      ),
    ),
    api_key_id: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('API key IDs to include.'),
        v.metadata({ examples: [['b40f2e87-24f1-42ed-b196-f5e79203f989']] }),
      ),
    ),
    api_zone: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Inference regions to include.'),
        v.metadata({ examples: [['us', 'eu']] }),
      ),
    ),
    service_tier: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description('Service tiers to include.'),
        v.metadata({ examples: [['standard', 'priority']] }),
      ),
    ),
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Inclusive start of the queried interval.'),
      v.metadata({ examples: ['2026-08-01T00:00:00Z'] }),
    ),
    end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Exclusive end of the queried interval.'),
      v.metadata({ examples: ['2026-09-01T00:00:00Z'] }),
    ),
    customer_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Customer scope derived from the authenticated Admin API key.'),
        v.metadata({ examples: ['69bc23d6-4db3-47ad-9cce-bda1b24509f2'] }),
      ),
    ),
    filters: v.optional(
      v.pipe(
        v.union([v.array(AdminUsageQueryFilterSchema), v.null()]),
        v.description('Additional inclusion or exclusion filters applied to the query.'),
        v.metadata({
          examples: [[{ field: 'billing_metric', operator: 'is', values: ['mistral-large'] }]],
        }),
      ),
    ),
    group_by: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.picklist([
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
          v.null(),
        ]),
        v.description('Dimensions used to group the returned usage rows.'),
        v.metadata({ examples: [['usage_type', 'billing_metric']] }),
      ),
    ),
    time_bucket: v.optional(
      v.pipe(
        v.union([
          v.picklist([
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
          v.null(),
        ]),
        v.description('Time interval used to bucket grouped rows.'),
        v.metadata({ examples: ['day'] }),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Applied row limit.'),
        v.metadata({ examples: [1000] }),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Applied row offset.'),
        v.metadata({ examples: [0] }),
      ),
    ),
    untracked: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('Applied attribution filter.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    include_nb_api_calls: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether distinct API-call counts were requested.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'UsageQueryParamsOUT' }),
)

export type UsageQueryParamsOUT = v.InferOutput<typeof UsageQueryParamsOUTSchema>

export const UsageQueryMetadataOUTSchema = v.pipe(
  v.object({
    query_params: v.pipe(
      UsageQueryParamsOUTSchema,
      v.description('Normalized parameters used by the usage service.'),
      v.metadata({ examples: [{ end: '2026-09-01T00:00:00Z', start: '2026-08-01T00:00:00Z' }] }),
    ),
    has_more: v.pipe(
      v.boolean(),
      v.description('Whether another page of grouped rows is available.'),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.metadata({ ref: 'UsageQueryMetadataOUT' }),
)

export type UsageQueryMetadataOUT = v.InferOutput<typeof UsageQueryMetadataOUTSchema>

export const UsageQueryRowOUTSchema = v.pipe(
  v.partial(
    v.object({
      customer_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Customer ID for this row.'),
        v.metadata({ examples: ['customer-id'] }),
      ),
      usage_type: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Usage event type.'),
        v.metadata({ examples: ['usage'] }),
      ),
      billing_metric: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Billing metric identifier.'),
        v.metadata({ examples: ['mistral-large'] }),
      ),
      billing_group: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Billing metric component.'),
        v.metadata({ examples: ['input'] }),
      ),
      workspace_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Workspace ID.'),
        v.metadata({ examples: ['workspace-id'] }),
      ),
      organization_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Organization ID.'),
        v.metadata({ examples: ['organization-id'] }),
      ),
      user_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('User ID.'),
        v.metadata({ examples: ['user-id'] }),
      ),
      service_account_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Service account ID.'),
        v.metadata({ examples: ['service-account-id'] }),
      ),
      api_key_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('API key ID.'),
        v.metadata({ examples: ['api-key-id'] }),
      ),
      api_zone: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Inference region.'),
        v.metadata({ examples: ['us'] }),
      ),
      service_tier: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Service tier.'),
        v.metadata({ examples: ['standard'] }),
      ),
      timestamp: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          "Timestamp of an unbucketed usage row, expressed using the request start timestamp's UTC offset.",
        ),
        v.metadata({ examples: ['2026-08-01T12:00:00Z'] }),
      ),
      time_bucket: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          "Start of the UTC time bucket, expressed using the request start timestamp's UTC offset.",
        ),
        v.metadata({ examples: ['2026-08-01T00:00:00Z'] }),
      ),
      value: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Total usage value for this row.'),
        v.metadata({ examples: [1500] }),
      ),
      count: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of usage records in this row.'),
        v.metadata({ examples: [12] }),
      ),
      nb_api_calls: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of distinct API calls.'),
        v.metadata({ examples: [10] }),
      ),
      billing_display_name: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Customer-facing billing metric name.'),
        v.metadata({ examples: ['mistral-large-latest'] }),
      ),
      customer_tier: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Customer tier.'),
        v.metadata({ examples: ['enterprise'] }),
      ),
      untracked: v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('Whether attribution was unavailable.'),
        v.metadata({ examples: [false] }),
      ),
      call_source: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Product source of the call.'),
        v.metadata({ examples: ['api'] }),
      ),
      call_type: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Type of call within its source.'),
        v.metadata({ examples: ['completion'] }),
      ),
      user_agent: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Harness identified from the request User-Agent header.'),
        v.metadata({ examples: ['claude_code'] }),
      ),
      resource_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('ID of the resource the usage is attributed to, such as a workflow ID.'),
        v.metadata({ examples: ['0199a6f5-7c3e-7b1a-9d2e-4f5a6b7c8d9e'] }),
      ),
      resource_version: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Version of the resource the usage is attributed to, when the resource is versioned.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UsageQueryRowOUT' }),
)

export type UsageQueryRowOUT = v.InferOutput<typeof UsageQueryRowOUTSchema>

export const UsageQueryOUTSchema = v.pipe(
  v.object({
    groups: v.pipe(
      v.array(UsageQueryRowOUTSchema),
      v.description('Grouped usage rows.'),
      v.metadata({ examples: [[]] }),
    ),
    aggregates: v.optional(
      v.pipe(
        v.union([UsageQueryAggregatesOUTSchema, v.null()]),
        v.description('Aggregates over the complete filtered result set when requested.'),
        v.metadata({
          examples: [
            {
              customer_count: 1,
              total_api_calls: 10,
              total_count: 12,
              total_value: 1500,
              usage_type_count: 2,
            },
          ],
        }),
      ),
    ),
    metadata: v.pipe(
      UsageQueryMetadataOUTSchema,
      v.description('Query parameters and pagination metadata.'),
      v.metadata({
        examples: [
          {
            has_more: false,
            query_params: { end: '2026-09-01T00:00:00Z', start: '2026-08-01T00:00:00Z' },
          },
        ],
      }),
    ),
  }),
  v.metadata({ ref: 'UsageQueryOUT' }),
)

export type UsageQueryOUT = v.InferOutput<typeof UsageQueryOUTSchema>

export const ActorTypeSchema = v.pipe(
  v.picklist(['HUMAN', 'API_KEY', 'ADMIN_API_KEY', 'SERVICE_ACCOUNT', 'OTHER']),
  v.metadata({ ref: 'ActorType' }),
)

export type ActorType = v.InferOutput<typeof ActorTypeSchema>

export const LimitScopeSchema = v.pipe(
  v.picklist(['org', 'workspace', 'user_group', 'user', 'api_key']),
  v.metadata({ ref: 'LimitScope' }),
)

export type LimitScope = v.InferOutput<typeof LimitScopeSchema>

export const AdminHeldByOutSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('`null` for an exemption.'),
      v.metadata({ examples: [500] }),
    ),
    limit_id: v.pipe(
      v.string(),
      v.description('The limit that holds the user or key instead.'),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
    scope: v.pipe(
      LimitScopeSchema,
      v.description('`user`, `api_key` or `user_group`.'),
      v.metadata({ examples: ['user'] }),
    ),
    used: v.pipe(
      v.union([v.number(), v.null()]),
      v.description('What it counts for the user or key in its window, in its currency.'),
      v.metadata({ examples: [12.5] }),
    ),
  }),
  v.metadata({ ref: 'AdminHeldByOut' }),
)

export type AdminHeldByOut = v.InferOutput<typeof AdminHeldByOutSchema>

export const AdminApiKeyUsageOutSchema = v.pipe(
  v.object({
    api_key_id: v.pipe(
      v.string(),
      v.description('The API key.'),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
    held_by: v.pipe(
      v.union([AdminHeldByOutSchema, v.null()]),
      v.description(
        'For the default: the limit that holds this user or key instead of it, when one does.',
      ),
      v.metadata({ examples: [null] }),
    ),
    products: v.pipe(
      v.array(v.string()),
      v.description('The products `used` counts.'),
      v.metadata({ examples: [['api', 'vibe_code']] }),
    ),
    resets_at: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When this window ends, for windows from first use.'),
      v.metadata({ examples: [null] }),
    ),
    used: v.pipe(
      v.number(),
      v.description("Spent in the current window, in the limit's currency."),
      v.metadata({ examples: [12.5] }),
    ),
  }),
  v.metadata({ ref: 'AdminApiKeyUsageOut' }),
)

export type AdminApiKeyUsageOut = v.InferOutput<typeof AdminApiKeyUsageOutSchema>

export const AdminApiKeysUsageOutSchema = v.pipe(
  v.object({
    api_keys: v.pipe(
      v.array(AdminApiKeyUsageOutSchema),
      v.description('This page, largest spend first.'),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page returned.'),
      v.metadata({ examples: [1] }),
    ),
    page_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The most API keys on a page.'),
      v.metadata({ examples: [25] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('How many API keys spent in the window.'),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.metadata({ ref: 'AdminApiKeysUsageOut' }),
)

export type AdminApiKeysUsageOut = v.InferOutput<typeof AdminApiKeysUsageOutSchema>

export const LimitErrorCodeSchema = v.pipe(
  v.pipe(
    v.union([
      v.literal(40001),
      v.literal(40002),
      v.literal(40003),
      v.literal(40004),
      v.literal(40005),
      v.literal(40006),
      v.literal(40007),
      v.literal(40008),
      v.literal(40009),
      v.literal(40010),
      v.literal(40011),
      v.literal(40012),
      v.literal(40020),
      v.literal(40021),
      v.literal(40030),
      v.literal(40031),
    ]),
    v.description(
      "What the Admin API's `error_code` says went wrong, so a script can rely on it when the message changes.\n\nBilling's own range on `/v1/admin`, apart from Dashboard's `ErrorCode`. Never reuse or renumber one.",
    ),
  ),
  v.metadata({ ref: 'LimitErrorCode' }),
)

export type LimitErrorCode = v.InferOutput<typeof LimitErrorCodeSchema>

export const AdminLimitErrorOutSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('What went wrong. The wording may change: rely on `error_code`.'),
    ),
    error_code: v.pipe(
      LimitErrorCodeSchema,
      v.description('What went wrong, as a stable code.'),
      v.metadata({ examples: [40006] }),
    ),
    limit_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('On a 409: the limit the subject already has on that product and window.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AdminLimitErrorOut' }),
)

export type AdminLimitErrorOut = v.InferOutput<typeof AdminLimitErrorOutSchema>

export const LimitAnchorSchema = v.pipe(
  v.pipe(
    v.picklist(['calendar', 'start', 'first_use']),
    v.description("Where a limit's windows are counted from."),
  ),
  v.metadata({ ref: 'LimitAnchor' }),
)

export type LimitAnchor = v.InferOutput<typeof LimitAnchorSchema>

export const GroupLimitKindSchema = v.pipe(
  v.picklist(['pool', 'per_member']),
  v.metadata({ ref: 'GroupLimitKind' }),
)

export type GroupLimitKind = v.InferOutput<typeof GroupLimitKindSchema>

export const LimitPeriodSchema = v.pipe(
  v.pipe(
    v.picklist(['hour', 'day', 'week', 'month', 'year', 'none']),
    v.description(
      "The unit of a limit's window, in UTC: the window is period_count of them (six hours are hour×6, a quarter\nmonth×3).",
    ),
  ),
  v.metadata({ ref: 'LimitPeriod' }),
)

export type LimitPeriod = v.InferOutput<typeof LimitPeriodSchema>

export const LimitProductSchema = v.pipe(
  v.picklist(['all', 'api', 'vibe_code']),
  v.metadata({ ref: 'LimitProduct' }),
)

export type LimitProduct = v.InferOutput<typeof LimitProductSchema>

export const AdminLimitInSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        "The limit, a whole amount in the organization's currency. `null` exempts a user from the default and their groups' allowances, an API key from the default, or a group's members (`per_member`) from the default; an exemption is on `all` usage with period `none`.",
      ),
      v.metadata({ examples: [100] }),
    ),
    anchor: v.optional(
      v.pipe(
        v.union([LimitAnchorSchema, v.null()]),
        v.description(
          "Where windows start: `calendar` (on the hour, at midnight, on Monday, on the 1st, on January 1, in UTC), `start` (from `anchor_at`), or `first_use` (each subject's first spend after its last window ended). Left out: `calendar`.",
        ),
        v.metadata({ examples: ['calendar'] }),
      ),
    ),
    anchor_at: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'With anchor `start` only: when the first window starts. Left out: when the limit is saved.',
        ),
        v.metadata({ examples: ['2026-12-01T00:00:00Z'] }),
      ),
    ),
    email_admins: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description(
          "Whether the organization's admins (a workspace's admins, for a workspace limit) get an email at 90% and 100% of the limit. Left out: false for a user's limit and a group's allowance for each member, true for the others.",
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    email_user: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description(
          "Whether the user gets an email at 90% and 100% of the limit. A user's limit and a group's allowance for each member only. Left out: true for those.",
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    group_kind: v.optional(
      v.pipe(
        v.union([GroupLimitKindSchema, v.null()]),
        v.description(
          'User group limits only: `pool` when the members share the limit, `per_member` when each member gets it.',
        ),
        v.metadata({ examples: ['per_member'] }),
      ),
    ),
    period: v.pipe(
      LimitPeriodSchema,
      v.description(
        "The unit of the limit's window. `none` is a fixed amount, counted from when it's saved and never reset.",
      ),
      v.metadata({ examples: ['month'] }),
    ),
    period_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          'How many periods a window lasts, for example 6 with `hour` for six hours. Left out: 1. A fixed amount takes none.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    product: v.pipe(
      v.optional(LimitProductSchema, 'all'),
      v.description(
        'The usage the limit counts: `api`, `vibe_code`, or `all` of it. The default every API key gets is on `api` only.',
      ),
      v.metadata({ examples: ['all'] }),
    ),
    scope: v.pipe(
      LimitScopeSchema,
      v.description(
        'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
      ),
      v.metadata({ examples: ['user'] }),
    ),
    subject_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
        ),
        v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'AdminLimitIn' }),
)

export type AdminLimitIn = v.InferOutput<typeof AdminLimitInSchema>

export const CurrencySchema = v.pipe(v.picklist(['EUR', 'USD']), v.metadata({ ref: 'Currency' }))

export type Currency = v.InferOutput<typeof CurrencySchema>

export const AdminLimitOutSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('The limit, in `currency`. `null` for an exemption.'),
      v.metadata({ examples: [100] }),
    ),
    anchor: v.pipe(
      LimitAnchorSchema,
      v.description('Where windows start.'),
      v.metadata({ examples: ['calendar'] }),
    ),
    anchor_at: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('With anchor `start`: when windows start.'),
      v.metadata({ examples: [null] }),
    ),
    currency: v.pipe(
      CurrencySchema,
      v.description("The limit's currency."),
      v.metadata({ examples: ['EUR'] }),
    ),
    email_admins: v.pipe(
      v.boolean(),
      v.description("Whether the admins get the limit's emails."),
      v.metadata({ examples: [true] }),
    ),
    email_user: v.pipe(
      v.boolean(),
      v.description("Whether the user gets the limit's emails."),
      v.metadata({ examples: [false] }),
    ),
    group_kind: v.pipe(
      v.union([GroupLimitKindSchema, v.null()]),
      v.description('User group limits only.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description("The limit's ID."),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
    period: v.pipe(
      LimitPeriodSchema,
      v.description("The unit of the limit's window."),
      v.metadata({ examples: ['month'] }),
    ),
    period_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('How many periods a window lasts.'),
      v.metadata({ examples: [1] }),
    ),
    product: v.pipe(
      LimitProductSchema,
      v.description('The usage the limit counts.'),
      v.metadata({ examples: ['api'] }),
    ),
    resets_at: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        "When the current window ends. `null` for a fixed amount, which never resets, and for windows from first use that aren't one subject's.",
      ),
      v.metadata({ examples: ['2026-12-01T00:00:00Z'] }),
    ),
    scope: v.pipe(
      LimitScopeSchema,
      v.description(
        'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
      ),
      v.metadata({ examples: ['workspace'] }),
    ),
    set_by_actor_metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Who last saved the limit: their IDs.'),
      v.metadata({ examples: [{ user_uuid: '3fa85f64-5717-4562-b3fc-2c963f66afa6' }] }),
    ),
    set_by_actor_type: v.pipe(
      ActorTypeSchema,
      v.description('Who last saved the limit.'),
      v.metadata({ examples: ['HUMAN'] }),
    ),
    starts_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the limit was saved: spend from before may not count toward it.'),
      v.metadata({ examples: ['2026-11-19T10:00:00Z'] }),
    ),
    subject_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
      ),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the limit was last saved.'),
      v.metadata({ examples: ['2026-11-19T10:00:00Z'] }),
    ),
    used: v.pipe(
      v.union([v.number(), v.null()]),
      v.description(
        "Spent in the current window, in `currency`. `null` when each user or key is counted on their own (the defaults, a group's allowance for each member) and for an exemption.",
      ),
      v.metadata({ examples: [42.17] }),
    ),
  }),
  v.metadata({ ref: 'AdminLimitOut' }),
)

export type AdminLimitOut = v.InferOutput<typeof AdminLimitOutSchema>

export const AdminLimitUpdateInSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          "The new limit, a whole amount in the limit's currency. Left out: unchanged. An exemption has no amount to change: delete it, then create a limit.",
        ),
        v.metadata({ examples: [200] }),
      ),
      email_admins: v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('Left out: unchanged.'),
        v.metadata({ examples: [true] }),
      ),
      email_user: v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('Left out: unchanged.'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.metadata({ ref: 'AdminLimitUpdateIn' }),
)

export type AdminLimitUpdateIn = v.InferOutput<typeof AdminLimitUpdateInSchema>

export const AdminLimitsOutSchema = v.pipe(
  v.object({
    limits: v.pipe(v.array(AdminLimitOutSchema), v.description('The limits on this page.')),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page returned.'),
      v.metadata({ examples: [1] }),
    ),
    page_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The most limits on a page.'),
      v.metadata({ examples: [25] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('How many limits match the request.'),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.metadata({ ref: 'AdminLimitsOut' }),
)

export type AdminLimitsOut = v.InferOutput<typeof AdminLimitsOutSchema>

export const AdminUserUsageOutSchema = v.pipe(
  v.object({
    held_by: v.pipe(
      v.union([AdminHeldByOutSchema, v.null()]),
      v.description(
        'For the default: the limit that holds this user or key instead of it, when one does.',
      ),
      v.metadata({ examples: [null] }),
    ),
    products: v.pipe(
      v.array(v.string()),
      v.description('The products `used` counts.'),
      v.metadata({ examples: [['api', 'vibe_code']] }),
    ),
    resets_at: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When this window ends, for windows from first use.'),
      v.metadata({ examples: [null] }),
    ),
    used: v.pipe(
      v.number(),
      v.description("Spent in the current window, in the limit's currency."),
      v.metadata({ examples: [12.5] }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user.'),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
  }),
  v.metadata({ ref: 'AdminUserUsageOut' }),
)

export type AdminUserUsageOut = v.InferOutput<typeof AdminUserUsageOutSchema>

export const AdminUsersUsageOutSchema = v.pipe(
  v.object({
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The page returned.'),
      v.metadata({ examples: [1] }),
    ),
    page_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The most users on a page.'),
      v.metadata({ examples: [25] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('How many users spent in the window.'),
      v.metadata({ examples: [1] }),
    ),
    users: v.pipe(
      v.array(AdminUserUsageOutSchema),
      v.description('This page, largest spend first.'),
    ),
  }),
  v.metadata({ ref: 'AdminUsersUsageOut' }),
)

export type AdminUsersUsageOut = v.InferOutput<typeof AdminUsersUsageOutSchema>

export const AppliedLimitsOutSchema = v.pipe(
  v.object({
    limits: v.pipe(
      v.array(AdminLimitOutSchema),
      v.description(
        "The limits that hold the user, with the user's own usage: their own limits (or exemption), else their groups' allowances for each member, else the default every user gets, window by window.",
      ),
    ),
  }),
  v.metadata({ ref: 'AppliedLimitsOut' }),
)

export type AppliedLimitsOut = v.InferOutput<typeof AppliedLimitsOutSchema>

export const APIPlanSchema = v.pipe(
  v.picklist(['FREE', 'PAY_AS_YOU_GO']),
  v.metadata({ ref: 'APIPlan' }),
)

export type APIPlan = v.InferOutput<typeof APIPlanSchema>

export const StaticWorkspaceRolesSchema = v.pipe(
  v.picklist([
    '48436751-ee56-44bd-8a2d-712233977821',
    '578584f1-4319-4c88-9948-38a5184483b6',
    '252a0825-40b9-4b98-be80-7658956f13e9',
    '17aa61c5-1c61-477e-a40a-e52c8ccd74b9',
    'b23cd6e0-91cd-4a8a-9869-b30366bf3966',
    '731eb2be-a74f-4070-b797-35bf7009e553',
  ]),
  v.metadata({ ref: 'StaticWorkspaceRoles' }),
)

export type StaticWorkspaceRoles = v.InferOutput<typeof StaticWorkspaceRolesSchema>

export const MemberWorkspaceInfoSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Workspace ID.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Workspace name.'),
      v.metadata({ examples: ['Product Team'] }),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Whether this is the default Workspace for the Organization.'),
    ),
    raw_roles: v.pipe(
      v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)),
      v.description('Workspace roles assigned to the member.'),
    ),
    raw_role: v.pipe(
      StaticWorkspaceRolesSchema,
      v.description("Deprecated single workspace role. Use 'raw_roles' instead."),
      v.metadata({ deprecated: true }),
    ),
  }),
  v.metadata({ ref: 'MemberWorkspaceInfo' }),
)

export type MemberWorkspaceInfo = v.InferOutput<typeof MemberWorkspaceInfoSchema>

export const PlanTypeSchema = v.pipe(
  v.picklist(['API', 'CHAT', 'ON_PREMISE', 'LICENSE', 'MISTRAL_CODE']),
  v.metadata({ ref: 'PlanType' }),
)

export type PlanType = v.InferOutput<typeof PlanTypeSchema>

export const ChatPlanSchema = v.pipe(
  v.picklist(['INDIVIDUAL', 'EDU', 'TEAM']),
  v.metadata({ ref: 'ChatPlan' }),
)

export type ChatPlan = v.InferOutput<typeof ChatPlanSchema>

export const CodePlanSchema = v.pipe(v.literal('ENTERPRISE'), v.metadata({ ref: 'CodePlan' }))

export type CodePlan = v.InferOutput<typeof CodePlanSchema>

export const SubscriptionStatusSchema = v.pipe(
  v.picklist(['NS', 'S', 'IC', 'A', 'CF', 'CG', 'C', 'PC', 'GP']),
  v.metadata({ ref: 'SubscriptionStatus' }),
)

export type SubscriptionStatus = v.InferOutput<typeof SubscriptionStatusSchema>

export const MemberSubscriptionOUTSchema = v.pipe(
  v.object({
    type: v.pipe(PlanTypeSchema, v.description('Type of subscription assigned to the member.')),
    plan: v.optional(
      v.pipe(
        v.union([APIPlanSchema, ChatPlanSchema, CodePlanSchema, v.null()]),
        v.description('Plan assigned to the member.'),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.union([SubscriptionStatusSchema, v.null()]),
        v.description('Current status of the member subscription.'),
      ),
    ),
    user: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('User ID associated with the subscription.'),
      ),
    ),
    self_service: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('Whether the subscription was created through self-service.'),
      ),
    ),
    member_has_access: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('Whether the member currently has access to the plan.'),
      ),
    ),
  }),
  v.metadata({ ref: 'MemberSubscriptionOUT' }),
)

export type MemberSubscriptionOUT = v.InferOutput<typeof MemberSubscriptionOUTSchema>

export const StaticOrganizationRolesSchema = v.pipe(
  v.picklist([
    '0d48f530-095c-43fe-8aea-6673bcacabe6',
    'c955f4e1-9477-43f0-8349-6fbc629fccc9',
    '7bde5959-d676-47d2-b779-35b64323d278',
  ]),
  v.metadata({ ref: 'StaticOrganizationRoles' }),
)

export type StaticOrganizationRoles = v.InferOutput<typeof StaticOrganizationRolesSchema>

export const MemberStatusSchema = v.pipe(
  v.picklist(['active', 'deactivated', 'blocked']),
  v.metadata({ ref: 'MemberStatus' }),
)

export type MemberStatus = v.InferOutput<typeof MemberStatusSchema>

export const AdminOrganizationMemberOUTSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Organization member ID.'),
    ),
    oid_id: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Identity provider ID for the member.'),
    ),
    name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Name of the Organization member.'),
      v.metadata({ examples: ['Alice Martin'] }),
    ),
    email: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Email address of the Organization member.'),
      v.metadata({ examples: ['alice.martin@example.com'] }),
    ),
    is_sso_outsider: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('Whether the member is outside the SSO domain.'),
      ),
    ),
    workspaces: v.optional(
      v.pipe(
        v.union([v.array(MemberWorkspaceInfoSchema), v.null()]),
        v.description(
          'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    subscriptions: v.pipe(
      v.optional(v.array(MemberSubscriptionOUTSchema), []),
      v.description('Subscriptions assigned to the member.'),
    ),
    raw_roles: v.pipe(
      v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
      v.description('Organization roles assigned to the member.'),
    ),
    raw_role: v.pipe(
      StaticOrganizationRolesSchema,
      v.description("Deprecated single organization role. Use 'raw_roles' instead."),
      v.metadata({ deprecated: true }),
    ),
    subscription_types: v.optional(
      v.pipe(
        v.union([v.array(v.picklist(['CHAT', 'MISTRAL_CODE'])), v.null()]),
        v.description('Product seats assigned to the member.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the member was added to the Organization.'),
    ),
    last_login_at: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
        ),
        v.metadata({ examples: ['2026-11-04T09:12:00Z'] }),
      ),
    ),
    status: v.pipe(
      v.optional(MemberStatusSchema, 'active'),
      v.description(
        'Account status of the member. Deactivated and blocked members cannot access the Organization.',
      ),
      v.metadata({ examples: ['active'] }),
    ),
    workspaces_total: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
  }),
  v.metadata({ ref: 'AdminOrganizationMemberOUT' }),
)

export type AdminOrganizationMemberOUT = v.InferOutput<typeof AdminOrganizationMemberOUTSchema>

export const OrganizationInviteOUTSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Organization invitation ID.'),
    ),
    raw_roles: v.pipe(
      v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
      v.description('Organization roles assigned by the invite.'),
    ),
    raw_role: v.pipe(
      StaticOrganizationRolesSchema,
      v.description("Deprecated single invite role. Use 'raw_roles' instead."),
      v.metadata({ deprecated: true }),
    ),
    email: v.pipe(
      v.string(),
      v.description('Email address invited to the Organization.'),
      v.metadata({ examples: ['alice.martin@example.com'] }),
    ),
    expired: v.pipe(v.boolean(), v.description('Whether the invitation has expired.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the invitation was created.'),
    ),
    workspace_uuids: v.pipe(
      v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        [],
      ),
      v.description('Workspace IDs the invited user will join.'),
    ),
  }),
  v.metadata({ ref: 'OrganizationInviteOUT' }),
)

export type OrganizationInviteOUT = v.InferOutput<typeof OrganizationInviteOUTSchema>

export const OrganizationAdminUsersOUTSchema = v.pipe(
  v.object({
    members: v.pipe(
      v.array(AdminOrganizationMemberOUTSchema),
      v.description('Organization members on this page.'),
    ),
    invites: v.pipe(
      v.array(OrganizationInviteOUTSchema),
      v.description('Pending Organization invitations on this page.'),
    ),
    total: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Total number of users and invitations that match the request.'),
    ),
    page: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Page number returned.'),
    ),
    page_size: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Maximum number of results per page.'),
    ),
  }),
  v.metadata({ ref: 'OrganizationAdminUsersOUT' }),
)

export type OrganizationAdminUsersOUT = v.InferOutput<typeof OrganizationAdminUsersOUTSchema>

export const OrganizationUsersCreateOUTSchema = v.pipe(
  v.object({
    invalid_emails: v.pipe(
      v.array(v.string()),
      v.description('Email addresses that could not be created.'),
    ),
    email_to_user_id: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Mapping from created user email to user identifier.'),
    ),
  }),
  v.metadata({ ref: 'OrganizationUsersCreateOUT' }),
)

export type OrganizationUsersCreateOUT = v.InferOutput<typeof OrganizationUsersCreateOUTSchema>

export const UserRoleSchema = v.pipe(v.picklist(['A', 'M', 'B']), v.metadata({ ref: 'UserRole' }))

export type UserRole = v.InferOutput<typeof UserRoleSchema>

export const OrganizationMemberCreateSchema = v.pipe(
  v.object({
    role_names: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.array(v.picklist(['member', 'billing_manager', 'organization_admin'])),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
      ),
    ),
    roles: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.array(UserRoleSchema), v.minLength(1)),
          v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
          v.null(),
        ]),
        v.description("Role values to assign. Mutually exclusive with 'role_names'."),
      ),
    ),
    role_name: v.optional(
      v.pipe(
        v.union([v.picklist(['member', 'billing_manager', 'organization_admin']), v.null()]),
        v.description(
          "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    role: v.optional(
      v.pipe(
        v.union([UserRoleSchema, StaticOrganizationRolesSchema, v.null()]),
        v.description(
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Email address of the user to create.'),
      v.metadata({ examples: ['alice.martin@example.com'] }),
    ),
    first_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('First name of the user to create.'),
      v.metadata({ examples: ['Alice'] }),
    ),
    last_name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Last name of the user to create.'),
      v.metadata({ examples: ['Martin'] }),
    ),
    subscription_types: v.optional(
      v.pipe(
        v.union([v.array(PlanTypeSchema), v.null()]),
        v.description('Product seats to assign to the user.'),
      ),
    ),
  }),
  v.metadata({ ref: 'OrganizationMemberCreate' }),
)

export type OrganizationMemberCreate = v.InferOutput<typeof OrganizationMemberCreateSchema>

export const OrganizationInvitesCreateOUTSchema = v.pipe(
  v.object({
    invalid_emails: v.pipe(
      v.array(v.string()),
      v.description('Email addresses that could not be invited.'),
    ),
    already_members: v.pipe(
      v.array(v.string()),
      v.description('Email addresses that already belong to the Organization.'),
    ),
    invited_members_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of invitations successfully created.'),
      ),
    ),
  }),
  v.metadata({ ref: 'OrganizationInvitesCreateOUT' }),
)

export type OrganizationInvitesCreateOUT = v.InferOutput<typeof OrganizationInvitesCreateOUTSchema>

export const OrganizationInviteINSchema = v.pipe(
  v.object({
    role_names: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.array(v.picklist(['member', 'billing_manager', 'organization_admin'])),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
      ),
    ),
    roles: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.array(UserRoleSchema), v.minLength(1)),
          v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
          v.null(),
        ]),
        v.description("Role values to assign. Mutually exclusive with 'role_names'."),
      ),
    ),
    role_name: v.optional(
      v.pipe(
        v.union([v.picklist(['member', 'billing_manager', 'organization_admin']), v.null()]),
        v.description(
          "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    role: v.optional(
      v.pipe(
        v.union([UserRoleSchema, StaticOrganizationRolesSchema, v.null()]),
        v.description(
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        'Email address, comma-separated emails, or newline-separated emails to invite.',
      ),
      v.metadata({ examples: ['alice.martin@example.com, bob.smith@example.com'] }),
    ),
    subscription_type: v.optional(
      v.pipe(
        v.union([PlanTypeSchema, v.null()]),
        v.description('Deprecated single product seat to assign.'),
      ),
    ),
    subscription_types: v.optional(
      v.pipe(
        v.union([v.array(PlanTypeSchema), v.null()]),
        v.description('Product seats to assign to invited users.'),
      ),
    ),
    subscription_seat_automatic_granting: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to grant subscription seats automatically.'),
    ),
    email_language: v.optional(
      v.pipe(
        v.union([
          v.picklist(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl', 'ko']),
          v.null(),
        ]),
        v.description('Language used for invitation emails.'),
      ),
    ),
    workspace_uuids: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.null(),
        ]),
        v.description('Workspace IDs the invited users should join.'),
      ),
    ),
  }),
  v.metadata({ ref: 'OrganizationInviteIN' }),
)

export type OrganizationInviteIN = v.InferOutput<typeof OrganizationInviteINSchema>

export const OrganizationUserInviteOUTSchema = v.pipe(
  v.object({
    invite_uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Organization invitation ID.'),
    ),
    email: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Email address invited to the Organization.'),
      v.metadata({ examples: ['alice.martin@example.com'] }),
    ),
    roles: v.pipe(
      v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
      v.description('Organization roles assigned by the invite.'),
    ),
    role: v.pipe(
      StaticOrganizationRolesSchema,
      v.description("Deprecated single invite role. Use 'roles' instead."),
      v.metadata({ deprecated: true }),
    ),
  }),
  v.metadata({ ref: 'OrganizationUserInviteOUT' }),
)

export type OrganizationUserInviteOUT = v.InferOutput<typeof OrganizationUserInviteOUTSchema>

export const DeleteOUTSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Deletion result message.'),
      v.metadata({ examples: ['Organization member deleted successfully'] }),
    ),
  }),
  v.metadata({ ref: 'DeleteOUT' }),
)

export type DeleteOUT = v.InferOutput<typeof DeleteOUTSchema>

export const AdminOrganizationMemberUpdateSchema = v.pipe(
  v.partial(
    v.object({
      role_names: v.pipe(
        v.union([
          v.pipe(
            v.array(v.picklist(['member', 'billing_manager', 'organization_admin'])),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
      ),
      roles: v.pipe(
        v.union([
          v.pipe(v.array(UserRoleSchema), v.minLength(1)),
          v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
          v.null(),
        ]),
        v.description("Role values to assign. Mutually exclusive with 'role_names'."),
      ),
      role_name: v.pipe(
        v.union([v.picklist(['member', 'billing_manager', 'organization_admin']), v.null()]),
        v.description(
          "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
        ),
        v.metadata({ deprecated: true }),
      ),
      role: v.pipe(
        v.union([UserRoleSchema, StaticOrganizationRolesSchema, v.null()]),
        v.description(
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        ),
        v.metadata({ deprecated: true }),
      ),
      subscription_types: v.pipe(
        v.union([v.array(v.picklist(['CHAT', 'MISTRAL_CODE'])), v.null()]),
        v.description('Product seats to assign to the member.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AdminOrganizationMemberUpdate' }),
)

export type AdminOrganizationMemberUpdate = v.InferOutput<
  typeof AdminOrganizationMemberUpdateSchema
>

export const AdminUserOUTSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Organization member ID.'),
    ),
    oid_id: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Identity provider ID for the member.'),
    ),
    name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Name of the Organization member.'),
      v.metadata({ examples: ['Alice Martin'] }),
    ),
    email: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Email address of the Organization member.'),
      v.metadata({ examples: ['alice.martin@example.com'] }),
    ),
    is_sso_outsider: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('Whether the member is outside the SSO domain.'),
      ),
    ),
    workspaces: v.optional(
      v.pipe(
        v.union([v.array(MemberWorkspaceInfoSchema), v.null()]),
        v.description(
          'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    subscriptions: v.pipe(
      v.optional(v.array(MemberSubscriptionOUTSchema), []),
      v.description('Subscriptions assigned to the member.'),
    ),
    raw_roles: v.pipe(
      v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
      v.description('Organization roles assigned to the member.'),
    ),
    raw_role: v.pipe(
      StaticOrganizationRolesSchema,
      v.description("Deprecated single organization role. Use 'raw_roles' instead."),
      v.metadata({ deprecated: true }),
    ),
    subscription_types: v.optional(
      v.pipe(
        v.union([v.array(v.picklist(['CHAT', 'MISTRAL_CODE'])), v.null()]),
        v.description('Product seats assigned to the member.'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the member was added to the Organization.'),
    ),
    last_login_at: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
        ),
        v.metadata({ examples: ['2026-11-04T09:12:00Z'] }),
      ),
    ),
    status: v.pipe(
      v.optional(MemberStatusSchema, 'active'),
      v.description(
        'Account status of the member. Deactivated and blocked members cannot access the Organization.',
      ),
      v.metadata({ examples: ['active'] }),
    ),
    workspaces_total: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
    first_name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('User first name.'),
      v.metadata({ examples: ['Alice'] }),
    ),
    last_name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('User last name.'),
      v.metadata({ examples: ['Martin'] }),
    ),
  }),
  v.metadata({ ref: 'AdminUserOUT' }),
)

export type AdminUserOUT = v.InferOutput<typeof AdminUserOUTSchema>

export const DeactivateUserOUTSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Deactivation result message.'),
      v.metadata({ examples: ['User deactivated successfully'] }),
    ),
  }),
  v.metadata({ ref: 'DeactivateUserOUT' }),
)

export type DeactivateUserOUT = v.InferOutput<typeof DeactivateUserOUTSchema>

export const ReactivateUserOUTSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Reactivation result message.'),
      v.metadata({ examples: ['User reactivated successfully'] }),
    ),
  }),
  v.metadata({ ref: 'ReactivateUserOUT' }),
)

export type ReactivateUserOUT = v.InferOutput<typeof ReactivateUserOUTSchema>

export const AdminUserWorkspacesOUTSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(MemberWorkspaceInfoSchema),
      v.description('Workspaces the member belongs to on this page, ordered by name.'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of Workspaces the member belongs to.'),
      v.metadata({ examples: [3] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Page number returned.'),
      v.metadata({ examples: [1] }),
    ),
    page_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of results per page.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({ ref: 'AdminUserWorkspacesOUT' }),
)

export type AdminUserWorkspacesOUT = v.InferOutput<typeof AdminUserWorkspacesOUTSchema>

export const RoleOutSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Role name.'),
      v.metadata({ examples: ['workspace_admin'] }),
    ),
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Role UUID.'),
    ),
    description: v.pipe(
      v.string(),
      v.description('Short description of the role.'),
      v.metadata({ examples: ['Can manage workspace members and settings'] }),
    ),
    is_custom_role: v.pipe(v.boolean(), v.description('Whether this role is custom-defined.')),
  }),
  v.metadata({ ref: 'RoleOut' }),
)

export type RoleOut = v.InferOutput<typeof RoleOutSchema>

export const RolesOutSchema = v.pipe(
  v.object({
    workspace_roles: v.pipe(
      v.array(RoleOutSchema),
      v.description('Workspace roles available to the Organization.'),
    ),
    organization_roles: v.pipe(
      v.array(RoleOutSchema),
      v.description('Organization roles available to the Organization.'),
    ),
  }),
  v.metadata({ ref: 'RolesOut' }),
)

export type RolesOut = v.InferOutput<typeof RolesOutSchema>

export const ApiObjectTypeSchema = v.pipe(
  v.pipe(v.literal('list'), v.description('Type of API object for pagination responses.')),
  v.metadata({ ref: 'ApiObjectType' }),
)

export type ApiObjectType = v.InferOutput<typeof ApiObjectTypeSchema>

export const WorkspaceSpendLimitOUTSchema = v.pipe(
  v.object({
    value: v.pipe(
      v.union([v.number(), v.null()]),
      v.description('Monthly spending limit for the Workspace.'),
    ),
    currency: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Currency used for the Workspace spending limit.'),
      v.metadata({ examples: ['USD'] }),
    ),
    no_monthly_limit: v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Whether the Workspace has no monthly spending limit.'),
    ),
  }),
  v.metadata({ ref: 'WorkspaceSpendLimitOUT' }),
)

export type WorkspaceSpendLimitOUT = v.InferOutput<typeof WorkspaceSpendLimitOUTSchema>

export const WorkspaceOUTSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Workspace ID.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Workspace name.'),
      v.metadata({ examples: ['Product Team'] }),
    ),
    description: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Workspace description.'),
      v.metadata({ examples: ['Workspace for product and design teams'] }),
    ),
    icon: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Workspace icon.'),
      v.metadata({ examples: ['★'] }),
    ),
    members_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of members in the Workspace.'),
      ),
    ),
    groups_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of groups assigned to the Workspace.'),
        v.metadata({ examples: [3] }),
      ),
    ),
    spend_limit: v.optional(
      v.pipe(
        v.union([WorkspaceSpendLimitOUTSchema, v.null()]),
        v.description('Workspace spending limit.'),
      ),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Whether this is the default Workspace for the Organization.'),
    ),
  }),
  v.metadata({ ref: 'WorkspaceOUT' }),
)

export type WorkspaceOUT = v.InferOutput<typeof WorkspaceOUTSchema>

export const WorkspacesOutSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of Workspaces that match the request.'),
    ),
    items: v.pipe(v.array(WorkspaceOUTSchema), v.description('Workspaces on this page.')),
    object: v.pipe(
      v.optional(ApiObjectTypeSchema, 'list'),
      v.description('Type of paginated API object.'),
    ),
    page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page number returned.')),
    page_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of results per page.'),
    ),
  }),
  v.metadata({ ref: 'WorkspacesOut' }),
)

export type WorkspacesOut = v.InferOutput<typeof WorkspacesOutSchema>

export const WorkspaceEnrichedOUTSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Workspace ID.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Workspace name.'),
      v.metadata({ examples: ['Product Team'] }),
    ),
    description: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Workspace description.'),
      v.metadata({ examples: ['Workspace for product and design teams'] }),
    ),
    icon: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Workspace icon.'),
      v.metadata({ examples: ['★'] }),
    ),
    members_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of members in the Workspace.'),
      ),
    ),
    groups_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of groups assigned to the Workspace.'),
        v.metadata({ examples: [3] }),
      ),
    ),
    spend_limit: v.optional(
      v.pipe(
        v.union([WorkspaceSpendLimitOUTSchema, v.null()]),
        v.description('Workspace spending limit.'),
      ),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Whether this is the default Workspace for the Organization.'),
    ),
    raw_roles: v.pipe(
      v.pipe(
        v.array(v.union([StaticWorkspaceRolesSchema, StaticOrganizationRolesSchema])),
        v.minLength(1),
      ),
      v.description('Roles granted for the Workspace.'),
    ),
    raw_role: v.pipe(
      v.union([StaticWorkspaceRolesSchema, StaticOrganizationRolesSchema]),
      v.description("Deprecated single role for the Workspace. Use 'raw_roles' instead."),
      v.metadata({ deprecated: true }),
    ),
  }),
  v.metadata({ ref: 'WorkspaceEnrichedOUT' }),
)

export type WorkspaceEnrichedOUT = v.InferOutput<typeof WorkspaceEnrichedOUTSchema>

export const AdminWorkspaceInSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Workspace name.'),
      v.metadata({ examples: ['Product Team'] }),
    ),
    description: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(255)), ''),
      v.description('Workspace description.'),
      v.metadata({ examples: ['Workspace for product and design teams'] }),
    ),
    icon: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(2)), ''),
      v.description('Workspace icon.'),
      v.metadata({ examples: ['★'] }),
    ),
    add_all_org_members: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to add all Organization members to the Workspace.'),
    ),
    admin_user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('User ID to grant the Workspace Admin role to.'),
    ),
  }),
  v.metadata({ ref: 'AdminWorkspaceIn' }),
)

export type AdminWorkspaceIn = v.InferOutput<typeof AdminWorkspaceInSchema>

export const UpdateWorkspaceINSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        v.description('Updated Workspace name.'),
        v.metadata({ examples: ['Product Team'] }),
      ),
      description: v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        v.description('Updated Workspace description.'),
        v.metadata({ examples: ['Workspace for product and design teams'] }),
      ),
      icon: v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(2)), v.null()]),
        v.description('Updated Workspace icon.'),
        v.metadata({ examples: ['★'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateWorkspaceIN' }),
)

export type UpdateWorkspaceIN = v.InferOutput<typeof UpdateWorkspaceINSchema>

export const AdminWorkspaceGroupGrantOUTSchema = v.pipe(
  v.object({
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the group assigned to the Workspace.'),
    ),
    group_name: v.pipe(
      v.string(),
      v.description('Name of the group assigned to the Workspace.'),
      v.metadata({ examples: ['Engineering'] }),
    ),
    roles: v.pipe(
      v.array(
        v.picklist([
          'user',
          'dev',
          'mistral_code_user',
          'cloud_user',
          'workspace_contributor',
          'workspace_admin',
        ]),
      ),
      v.description('Names of the Workspace roles the group assignment grants.'),
      v.metadata({ examples: [['user']] }),
    ),
  }),
  v.metadata({ ref: 'AdminWorkspaceGroupGrantOUT' }),
)

export type AdminWorkspaceGroupGrantOUT = v.InferOutput<typeof AdminWorkspaceGroupGrantOUTSchema>

export const AdminWorkspaceMemberOUTSchema = v.pipe(
  v.object({
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('User ID of the Workspace member.'),
    ),
    name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Name of the Workspace member.'),
      v.metadata({ examples: ['Alice Martin'] }),
    ),
    email: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Email address of the Workspace member.'),
      v.metadata({ examples: ['alice.martin@example.com'] }),
    ),
    direct_member: v.pipe(
      v.boolean(),
      v.description(
        'Whether the user is a direct member of the Workspace. Members who only belong to it through a group are managed by changing the group.',
      ),
      v.metadata({ examples: [true] }),
    ),
    roles: v.pipe(
      v.array(
        v.picklist([
          'user',
          'dev',
          'mistral_code_user',
          'cloud_user',
          'workspace_contributor',
          'workspace_admin',
        ]),
      ),
      v.description('Names of the Workspace roles assigned directly to the member.'),
      v.metadata({ examples: [['workspace_admin']] }),
    ),
    group_grants: v.pipe(
      v.array(AdminWorkspaceGroupGrantOUTSchema),
      v.description(
        'Groups assigned to the Workspace that grant the member roles, with the roles each one grants.',
      ),
    ),
    externally_managed: v.pipe(
      v.boolean(),
      v.description(
        'Whether the member is managed by an external identity provider, through SSO or SCIM.',
      ),
      v.metadata({ examples: [false] }),
    ),
    status: v.pipe(MemberStatusSchema, v.description('Account status of the member.')),
  }),
  v.metadata({ ref: 'AdminWorkspaceMemberOUT' }),
)

export type AdminWorkspaceMemberOUT = v.InferOutput<typeof AdminWorkspaceMemberOUTSchema>

export const AdminWorkspaceUsersOUTSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(AdminWorkspaceMemberOUTSchema),
      v.description('Members of the Workspace on this page, direct or through a group.'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of members of the Workspace.'),
      v.metadata({ examples: [42] }),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Page number returned.'),
      v.metadata({ examples: [1] }),
    ),
    page_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of results per page.'),
      v.metadata({ examples: [25] }),
    ),
  }),
  v.metadata({ ref: 'AdminWorkspaceUsersOUT' }),
)

export type AdminWorkspaceUsersOUT = v.InferOutput<typeof AdminWorkspaceUsersOUTSchema>

export const AddOrUpdateUsersToWorkspaceOUTSchema = v.pipe(
  v.object({
    added_members_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of users added to the Workspace.'),
    ),
    updated_members_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of Workspace members updated.'),
    ),
  }),
  v.metadata({ ref: 'AddOrUpdateUsersToWorkspaceOUT' }),
)

export type AddOrUpdateUsersToWorkspaceOUT = v.InferOutput<
  typeof AddOrUpdateUsersToWorkspaceOUTSchema
>

export const WorkspaceRoleSchema = v.pipe(
  v.picklist(['A', 'M']),
  v.metadata({ ref: 'WorkspaceRole' }),
)

export type WorkspaceRole = v.InferOutput<typeof WorkspaceRoleSchema>

export const AdminWorkspaceMemberUpsertSingleINSchema = v.pipe(
  v.pipe(
    v.object({
      add_roles: v.optional(
        v.pipe(
          v.union([v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)), v.null()]),
          v.description(
            "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
          ),
          v.metadata({ examples: [['48436751-ee56-44bd-8a2d-712233977821']] }),
        ),
      ),
      add_role_names: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.array(
                v.picklist([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              ),
              v.minLength(1),
            ),
            v.null(),
          ]),
          v.description(
            "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
          ),
          v.metadata({ examples: [['user']] }),
        ),
      ),
      remove_roles: v.optional(
        v.pipe(
          v.union([v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)), v.null()]),
          v.description(
            "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
          ),
          v.metadata({ examples: [['578584f1-4319-4c88-9948-38a5184483b6']] }),
        ),
      ),
      remove_role_names: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.array(
                v.picklist([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              ),
              v.minLength(1),
            ),
            v.null(),
          ]),
          v.description(
            "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
          ),
          v.metadata({ examples: [['dev']] }),
        ),
      ),
      role_names: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.array(
                v.picklist([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              ),
              v.minLength(1),
            ),
            v.null(),
          ]),
          v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.array(WorkspaceRoleSchema), v.minLength(1)),
            v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)),
            v.null(),
          ]),
          v.description("Role values to assign. Mutually exclusive with 'role_names'."),
        ),
      ),
      role_name: v.optional(
        v.pipe(
          v.union([
            v.picklist([
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ]),
            v.null(),
          ]),
          v.description(
            "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
          v.description(
            "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      user_uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('User ID of the Workspace member.'),
      ),
    }),
    v.description(
      'Workspace member to add or update, either by setting its roles or by adding and removing some.',
    ),
  ),
  v.metadata({ ref: 'AdminWorkspaceMemberUpsertSingleIN' }),
)

export type AdminWorkspaceMemberUpsertSingleIN = v.InferOutput<
  typeof AdminWorkspaceMemberUpsertSingleINSchema
>

export const AdminWorkspaceMemberUpsertINSchema = v.pipe(
  v.partial(
    v.object({
      members: v.pipe(
        v.union([v.array(AdminWorkspaceMemberUpsertSingleINSchema), v.null()]),
        v.description(
          "Workspace members to add or update. 'roles' or 'role_names' replace the member's roles; 'add_*' and 'remove_*' change them without touching the others.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AdminWorkspaceMemberUpsertIN' }),
)

export type AdminWorkspaceMemberUpsertIN = v.InferOutput<typeof AdminWorkspaceMemberUpsertINSchema>

export const AddUsersToWorkspaceOUTSchema = v.pipe(
  v.object({
    added_members_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of users added to the Workspace.'),
    ),
  }),
  v.metadata({ ref: 'AddUsersToWorkspaceOUT' }),
)

export type AddUsersToWorkspaceOUT = v.InferOutput<typeof AddUsersToWorkspaceOUTSchema>

export const AdminWorkspaceMemberSingleINSchema = v.pipe(
  v.object({
    role_names: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.array(
              v.picklist([
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ]),
            ),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
      ),
    ),
    roles: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.array(WorkspaceRoleSchema), v.minLength(1)),
          v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)),
          v.null(),
        ]),
        v.description("Role values to assign. Mutually exclusive with 'role_names'."),
      ),
    ),
    role_name: v.optional(
      v.pipe(
        v.union([
          v.picklist([
            'user',
            'dev',
            'mistral_code_user',
            'cloud_user',
            'workspace_contributor',
            'workspace_admin',
          ]),
          v.null(),
        ]),
        v.description(
          "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    role: v.optional(
      v.pipe(
        v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
        v.description(
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    user_uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('User ID of the Workspace member.'),
    ),
  }),
  v.metadata({ ref: 'AdminWorkspaceMemberSingleIN' }),
)

export type AdminWorkspaceMemberSingleIN = v.InferOutput<typeof AdminWorkspaceMemberSingleINSchema>

export const AdminWorkspaceMemberINSchema = v.pipe(
  v.partial(
    v.object({
      members: v.pipe(
        v.union([v.array(AdminWorkspaceMemberSingleINSchema), v.null()]),
        v.description('Workspace members to add or update.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AdminWorkspaceMemberIN' }),
)

export type AdminWorkspaceMemberIN = v.InferOutput<typeof AdminWorkspaceMemberINSchema>

export const RemoveWorkspaceMembersOUTSchema = v.pipe(
  v.object({
    deleted_members_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of Workspace members removed.'),
    ),
    not_deleted_members: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.null(),
        ]),
        v.description('Users that could not be removed.'),
      ),
    ),
  }),
  v.metadata({ ref: 'RemoveWorkspaceMembersOUT' }),
)

export type RemoveWorkspaceMembersOUT = v.InferOutput<typeof RemoveWorkspaceMembersOUTSchema>

export const BaseWorkspaceMemberINSchema = v.pipe(
  v.object({
    user_uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('User ID of the Workspace member.'),
    ),
  }),
  v.metadata({ ref: 'BaseWorkspaceMemberIN' }),
)

export type BaseWorkspaceMemberIN = v.InferOutput<typeof BaseWorkspaceMemberINSchema>

export const RemoveWorkspaceMembersINSchema = v.pipe(
  v.object({
    members: v.pipe(
      v.array(BaseWorkspaceMemberINSchema),
      v.description('Workspace members to remove.'),
    ),
  }),
  v.metadata({ ref: 'RemoveWorkspaceMembersIN' }),
)

export type RemoveWorkspaceMembersIN = v.InferOutput<typeof RemoveWorkspaceMembersINSchema>

export const TokenLimitsByModelSchema = v.pipe(
  v.object({
    tokens_per_minute: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum tokens allowed per minute.'),
    ),
    tokens_per_month: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum tokens allowed per month.'),
    ),
  }),
  v.metadata({ ref: 'TokenLimitsByModel' }),
)

export type TokenLimitsByModel = v.InferOutput<typeof TokenLimitsByModelSchema>

export const RateLimitsOUTSchema = v.pipe(
  v.object({
    requests_per_second: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum API requests allowed per second.'),
    ),
    tokens_limits_by_model: v.pipe(
      v.record(v.string(), TokenLimitsByModelSchema),
      v.description('Token limits for each model.'),
    ),
  }),
  v.metadata({ ref: 'RateLimitsOUT' }),
)

export type RateLimitsOUT = v.InferOutput<typeof RateLimitsOUTSchema>

export const UsageLimitsSchema = v.pipe(
  v.object({
    no_monthly_limit: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether no monthly usage limit is configured.'),
    ),
    monthly_limit_reached: v.pipe(
      v.boolean(),
      v.description('Whether the monthly usage limit has been reached.'),
    ),
    usage: v.optional(
      v.pipe(
        v.union([v.number(), v.null()]),
        v.description('Current usage counted against the limit.'),
      ),
    ),
    vibe_usage: v.optional(
      v.pipe(
        v.union([v.number(), v.null()]),
        v.description('Current Vibe usage counted against the limit.'),
      ),
    ),
    total_usage: v.optional(
      v.pipe(
        v.union([v.number(), v.null()]),
        v.description('Total current usage counted against the limit.'),
      ),
    ),
    usage_limit: v.optional(
      v.pipe(v.union([v.number(), v.null()]), v.description('Current usage limit.')),
    ),
  }),
  v.metadata({ ref: 'UsageLimits' }),
)

export type UsageLimits = v.InferOutput<typeof UsageLimitsSchema>

export const LimitsContextSchema = v.pipe(
  v.object({
    completion: v.pipe(UsageLimitsSchema, v.description('Completion usage and rate limits.')),
    last_payment_failure: v.pipe(
      v.boolean(),
      v.description('Whether the latest payment attempt failed.'),
    ),
    last_payment_failure_protection: v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Whether payment failure protection is enabled.'),
    ),
    currency: v.pipe(
      v.string(),
      v.description('Currency used for usage and limit amounts.'),
      v.metadata({ examples: ['USD'] }),
    ),
  }),
  v.metadata({ ref: 'LimitsContext' }),
)

export type LimitsContext = v.InferOutput<typeof LimitsContextSchema>

export const LimitsOUTSchema = v.pipe(
  v.object({
    limits: v.pipe(
      LimitsContextSchema,
      v.description('Usage, rate, and job limits for the Organization.'),
    ),
  }),
  v.metadata({ ref: 'LimitsOUT' }),
)

export type LimitsOUT = v.InferOutput<typeof LimitsOUTSchema>

export const NewUsageLimitINSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The monthly cap on what the organization is billed beyond its included usage.',
      ),
    ),
    no_monthly_limit: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to remove the monthly cap.'),
    ),
  }),
  v.metadata({ ref: 'NewUsageLimitIN' }),
)

export type NewUsageLimitIN = v.InferOutput<typeof NewUsageLimitINSchema>

export const ApiZoneSchema = v.pipe(
  v.picklist(['global', 'us', 'eu']),
  v.metadata({ ref: 'ApiZone' }),
)

export type ApiZone = v.InferOutput<typeof ApiZoneSchema>

export const BasicModelUsageDataJSONSchema = v.pipe(
  v.object({
    models: v.pipe(
      v.record(v.string(), v.record(v.string(), v.array(v.any()))),
      v.description('Usage data grouped by model.'),
    ),
  }),
  v.metadata({ ref: 'BasicModelUsageDataJSON' }),
)

export type BasicModelUsageDataJSON = v.InferOutput<typeof BasicModelUsageDataJSONSchema>

export const FineTuningDataJSONSchema = v.pipe(
  v.object({
    training: v.pipe(
      v.record(v.string(), v.record(v.string(), v.array(v.any()))),
      v.description('Fine-tuning training usage.'),
    ),
    storage: v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.integer())),
      v.description('Fine-tuning storage usage.'),
    ),
  }),
  v.metadata({ ref: 'FineTuningDataJSON' }),
)

export type FineTuningDataJSON = v.InferOutput<typeof FineTuningDataJSONSchema>

export const LagoEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'LagoEventType' }),
)

export type LagoEventType = v.InferOutput<typeof LagoEventTypeSchema>

export const LibrariesAPIUsageDataJSONSchema = v.pipe(
  v.object({
    pages: v.pipe(BasicModelUsageDataJSONSchema, v.description('Page usage for Libraries API.')),
    tokens: v.pipe(BasicModelUsageDataJSONSchema, v.description('Token usage for Libraries API.')),
    audio_seconds: v.pipe(
      BasicModelUsageDataJSONSchema,
      v.description('Audio usage for Libraries API.'),
    ),
  }),
  v.metadata({ ref: 'LibrariesAPIUsageDataJSON' }),
)

export type LibrariesAPIUsageDataJSON = v.InferOutput<typeof LibrariesAPIUsageDataJSONSchema>

export const ServiceTierSchema = v.pipe(
  v.pipe(
    v.picklist(['standard', 'priority']),
    v.description('The service tier a request is resolved to and routed on.'),
  ),
  v.metadata({ ref: 'ServiceTier' }),
)

export type ServiceTier = v.InferOutput<typeof ServiceTierSchema>

export const PriceDataSchema = v.pipe(
  v.object({
    event_type: v.pipe(
      v.union([LagoEventTypeSchema, v.null()]),
      v.description('Billing event type for the price.'),
    ),
    billing_metric: v.pipe(v.string(), v.description('Billing metric this price applies to.')),
    billing_group: v.pipe(v.string(), v.description('Billing metric group this price applies to.')),
    api_zone: v.pipe(ApiZoneSchema, v.description('API zone this price applies to.')),
    service_tier: v.pipe(ServiceTierSchema, v.description('Service tier this price applies to.')),
    price: v.pipe(
      v.union([v.number(), v.string()]),
      v.description('Unit price for the billing metric.'),
    ),
  }),
  v.metadata({ ref: 'PriceData' }),
)

export type PriceData = v.InferOutput<typeof PriceDataSchema>

export const VibeCodeUsageDataJSONSchema = v.pipe(
  v.object({
    completion: v.pipe(
      BasicModelUsageDataJSONSchema,
      v.description('Vibe Code completion (token) usage data.'),
    ),
    ocr: v.pipe(BasicModelUsageDataJSONSchema, v.description('Vibe Code OCR usage data.')),
    connectors: v.pipe(
      BasicModelUsageDataJSONSchema,
      v.description('Vibe Code connectors usage data.'),
    ),
    audio: v.pipe(
      BasicModelUsageDataJSONSchema,
      v.description('Vibe Code audio transcription usage data.'),
    ),
    audio_characters: v.pipe(
      BasicModelUsageDataJSONSchema,
      v.description('Vibe Code text-to-speech usage data.'),
    ),
  }),
  v.metadata({ ref: 'VibeCodeUsageDataJSON' }),
)

export type VibeCodeUsageDataJSON = v.InferOutput<typeof VibeCodeUsageDataJSONSchema>

export const UsageOUTJSONSchema = v.pipe(
  v.object({
    completion: v.pipe(BasicModelUsageDataJSONSchema, v.description('Completion usage data.')),
    ocr: v.pipe(BasicModelUsageDataJSONSchema, v.description('OCR usage data.')),
    connectors: v.pipe(BasicModelUsageDataJSONSchema, v.description('Connector usage data.')),
    libraries_api: v.pipe(
      LibrariesAPIUsageDataJSONSchema,
      v.description('Libraries API usage data.'),
    ),
    fine_tuning: v.pipe(FineTuningDataJSONSchema, v.description('Fine-tuning usage data.')),
    audio: v.pipe(BasicModelUsageDataJSONSchema, v.description('Audio usage data.')),
    audio_characters: v.pipe(
      BasicModelUsageDataJSONSchema,
      v.description('Text-to-speech (audio characters) usage data.'),
    ),
    audio_agents: v.pipe(
      BasicModelUsageDataJSONSchema,
      v.description('Audio Agent session duration usage data.'),
    ),
    vibe_usage: v.pipe(
      v.number(),
      v.description('Legacy Vibe usage field. Always 0; use the Vibe usage API instead.'),
    ),
    vibe_code: v.pipe(
      VibeCodeUsageDataJSONSchema,
      v.description('Vibe Code usage data, broken down by sub-usage type.'),
    ),
    chat: v.pipe(BasicModelUsageDataJSONSchema, v.description('Chat usage data.')),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Reference date for the usage period.'),
    ),
    previous_month: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Previous month in the usage report.'),
    ),
    next_month: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Next month in the usage report.'),
    ),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Start of the usage period.'),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('End of the usage period.'),
    ),
    currency: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Currency used for usage prices.'),
    ),
    currency_symbol: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Currency symbol used for usage prices.'),
    ),
    prices: v.pipe(
      v.union([v.array(PriceDataSchema), v.null()]),
      v.description('Prices used to calculate usage amounts.'),
    ),
  }),
  v.metadata({ ref: 'UsageOUTJSON' }),
)

export type UsageOUTJSON = v.InferOutput<typeof UsageOUTJSONSchema>

export const TargetTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TargetType' }),
)

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const AuditLogEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AuditLogEventType' }),
)

export type AuditLogEventType = v.InferOutput<typeof AuditLogEventTypeSchema>

export const AuditLogOutSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the audit log entry was created.'),
    ),
    actor_type: v.pipe(ActorTypeSchema, v.description('Type of actor that performed the action.')),
    actor_metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Details about who performed the action.'),
    ),
    event_type: v.pipe(
      AuditLogEventTypeSchema,
      v.description('Type of action recorded in the audit log.'),
    ),
    event_metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Details about the recorded action.'),
    ),
    target_type: v.pipe(
      TargetTypeSchema,
      v.description('Type of resource affected by the action.'),
    ),
    target_metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Details about the affected resource.'),
    ),
    log_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Audit log entry ID.')),
    organization_uuid: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Organization ID for the audit log entry.'),
      ),
    ),
    workspace_uuid: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Workspace ID for the audit log entry.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AuditLogOut' }),
)

export type AuditLogOut = v.InferOutput<typeof AuditLogOutSchema>

export const AdminUserGroupOutSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('User group ID.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Name of the user group.'),
      v.metadata({ examples: ['Engineering Team'] }),
    ),
    description: v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
      v.description('Optional description of the user group.'),
      v.metadata({ examples: ['Members of the platform engineering team'] }),
    ),
    externally_managed: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description('Whether the group is managed by an external system.'),
      ),
    ),
    organization_role: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Organization role assigned to the group.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AdminUserGroupOut' }),
)

export type AdminUserGroupOut = v.InferOutput<typeof AdminUserGroupOutSchema>

export const AdminUserGroupsOutSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of user groups that match the request.'),
    ),
    items: v.pipe(v.array(AdminUserGroupOutSchema), v.description('User groups on this page.')),
    page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page number returned.')),
    page_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of results per page.'),
    ),
  }),
  v.metadata({ ref: 'AdminUserGroupsOut' }),
)

export type AdminUserGroupsOut = v.InferOutput<typeof AdminUserGroupsOutSchema>

export const AdminUserGroupInSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Name of the user group.'),
      v.metadata({ examples: ['Engineering Team'] }),
    ),
    description: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        v.description('Optional description of the user group.'),
        v.metadata({ examples: ['Members of the platform engineering team'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'AdminUserGroupIn' }),
)

export type AdminUserGroupIn = v.InferOutput<typeof AdminUserGroupInSchema>

export const AdminProvisionGroupToWorkspaceInSchema = v.pipe(
  v.object({
    user_group_uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('User group ID to provision.'),
    ),
    workspace_uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Workspace ID where the group is provisioned.'),
    ),
    workspace_role: v.optional(
      v.pipe(
        v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
        v.description(
          "Workspace role value to assign to the group. Mutually exclusive with 'workspace_role_name'.",
        ),
      ),
    ),
    workspace_role_name: v.optional(
      v.pipe(
        v.union([
          v.picklist([
            'user',
            'dev',
            'mistral_code_user',
            'cloud_user',
            'workspace_contributor',
            'workspace_admin',
          ]),
          v.null(),
        ]),
        v.description(
          "Workspace role name to assign to the group. Mutually exclusive with 'workspace_role'.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AdminProvisionGroupToWorkspaceIn' }),
)

export type AdminProvisionGroupToWorkspaceIn = v.InferOutput<
  typeof AdminProvisionGroupToWorkspaceInSchema
>

export const AdminUpdateUserGroupInSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        v.description('Updated name of the user group.'),
        v.metadata({ examples: ['Engineering Team'] }),
      ),
      description: v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        v.description(
          'Updated description of the user group. Pass an empty string to clear it; omit the field or pass null to leave it unchanged.',
        ),
        v.metadata({ examples: ['Members of the platform engineering team'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'AdminUpdateUserGroupIn' }),
)

export type AdminUpdateUserGroupIn = v.InferOutput<typeof AdminUpdateUserGroupInSchema>

export const AdminUserGroupMemberOutSchema = v.pipe(
  v.object({
    user_uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('User ID of the group member.'),
    ),
    name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Name of the group member.'),
      v.metadata({ examples: ['Alice Martin'] }),
    ),
    email: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Email address of the group member.'),
      v.metadata({ examples: ['alice.martin@example.com'] }),
    ),
  }),
  v.metadata({ ref: 'AdminUserGroupMemberOut' }),
)

export type AdminUserGroupMemberOut = v.InferOutput<typeof AdminUserGroupMemberOutSchema>

export const AdminUserGroupMembersOutSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of group members that match the request.'),
    ),
    members: v.pipe(
      v.array(AdminUserGroupMemberOutSchema),
      v.description('Group members on this page.'),
    ),
    page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page number returned.')),
    page_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of results per page.'),
    ),
  }),
  v.metadata({ ref: 'AdminUserGroupMembersOut' }),
)

export type AdminUserGroupMembersOut = v.InferOutput<typeof AdminUserGroupMembersOutSchema>

export const AdminAssignUsersToGroupInSchema = v.pipe(
  v.object({
    user_uuids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('User IDs to add to the group.'),
    ),
  }),
  v.metadata({ ref: 'AdminAssignUsersToGroupIn' }),
)

export type AdminAssignUsersToGroupIn = v.InferOutput<typeof AdminAssignUsersToGroupInSchema>

export const WorkspaceRoleRefSchema = v.pipe(
  v.object({
    name: v.string(),
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({ ref: 'WorkspaceRoleRef' }),
)

export type WorkspaceRoleRef = v.InferOutput<typeof WorkspaceRoleRefSchema>

export const GroupWorkspaceAssignmentOutSchema = v.pipe(
  v.object({
    roles: v.array(WorkspaceRoleRefSchema),
    role_uuid: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Deprecated: Workspace assignments now support multiple roles. This field only contains the UUID of the first entry in `roles`; use `roles` instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    role_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Deprecated: Workspace assignments now support multiple roles. This field only contains the name of the first entry in `roles`; use `roles` instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    workspace_uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspace_name: v.pipe(
      v.string(),
      v.description('Name of the Workspace.'),
      v.metadata({ examples: ['Product Team'] }),
    ),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'GroupWorkspaceAssignmentOut' }),
)

export type GroupWorkspaceAssignmentOut = v.InferOutput<typeof GroupWorkspaceAssignmentOutSchema>

export const GroupWorkspaceAssignmentsOutSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of Workspace assignments that match the request.'),
    ),
    items: v.pipe(
      v.array(GroupWorkspaceAssignmentOutSchema),
      v.description('Workspace assignments on this page.'),
    ),
    page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page number returned.')),
    page_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of results per page.'),
    ),
  }),
  v.metadata({ ref: 'GroupWorkspaceAssignmentsOut' }),
)

export type GroupWorkspaceAssignmentsOut = v.InferOutput<typeof GroupWorkspaceAssignmentsOutSchema>

export const AdminAssignGroupToWorkspaceInSchema = v.pipe(
  v.object({
    role_names: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.array(
              v.picklist([
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ]),
            ),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
      ),
    ),
    roles: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.array(v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description("Role values to assign. Mutually exclusive with 'role_names'."),
      ),
    ),
    role: v.optional(
      v.pipe(
        v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
        v.description("Deprecated single role value. Use 'role_names' instead."),
        v.metadata({ deprecated: true }),
      ),
    ),
    workspace_uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({ ref: 'AdminAssignGroupToWorkspaceIn' }),
)

export type AdminAssignGroupToWorkspaceIn = v.InferOutput<
  typeof AdminAssignGroupToWorkspaceInSchema
>

export const AdminUpdateGroupWorkspaceAssignmentInSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        add_roles: v.pipe(
          v.union([v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)), v.null()]),
          v.description(
            "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
          ),
          v.metadata({ examples: [['48436751-ee56-44bd-8a2d-712233977821']] }),
        ),
        add_role_names: v.pipe(
          v.union([
            v.pipe(
              v.array(
                v.picklist([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              ),
              v.minLength(1),
            ),
            v.null(),
          ]),
          v.description(
            "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
          ),
          v.metadata({ examples: [['user']] }),
        ),
        remove_roles: v.pipe(
          v.union([v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)), v.null()]),
          v.description(
            "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
          ),
          v.metadata({ examples: [['578584f1-4319-4c88-9948-38a5184483b6']] }),
        ),
        remove_role_names: v.pipe(
          v.union([
            v.pipe(
              v.array(
                v.picklist([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              ),
              v.minLength(1),
            ),
            v.null(),
          ]),
          v.description(
            "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
          ),
          v.metadata({ examples: [['dev']] }),
        ),
        role_names: v.pipe(
          v.union([
            v.pipe(
              v.array(
                v.picklist([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              ),
              v.minLength(1),
            ),
            v.null(),
          ]),
          v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
        ),
        roles: v.pipe(
          v.union([
            v.pipe(
              v.array(v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])),
              v.minLength(1),
            ),
            v.null(),
          ]),
          v.description("Role values to assign. Mutually exclusive with 'role_names'."),
        ),
        role: v.pipe(
          v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
          v.description("Deprecated single role value. Use 'role_names' instead."),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
    v.description("Either set the group's roles on the Workspace, or add and remove some of them."),
  ),
  v.metadata({ ref: 'AdminUpdateGroupWorkspaceAssignmentIn' }),
)

export type AdminUpdateGroupWorkspaceAssignmentIn = v.InferOutput<
  typeof AdminUpdateGroupWorkspaceAssignmentInSchema
>

export const AdminUpdateUserGroupOrganizationRoleInSchema = v.pipe(
  v.object({
    organization_role: v.pipe(
      v.union([
        v.picklist(['member', 'billing_manager', 'organization_admin']),
        UserRoleSchema,
        StaticOrganizationRolesSchema,
      ]),
      v.description(
        'Organization role to assign to the group: a role name (`member`, `billing_manager`, `organization_admin`) or a role UUID.',
      ),
    ),
  }),
  v.metadata({ ref: 'AdminUpdateUserGroupOrganizationRoleIn' }),
)

export type AdminUpdateUserGroupOrganizationRoleIn = v.InferOutput<
  typeof AdminUpdateUserGroupOrganizationRoleInSchema
>

export const ActionAvailableSchema = v.pipe(
  v.pipe(
    v.object({ status: v.optional(v.literal('available'), 'available') }),
    v.description('The viewer may perform the action on the resource.'),
  ),
  v.metadata({ ref: 'ActionAvailable' }),
)

export type ActionAvailable = v.InferOutput<typeof ActionAvailableSchema>

export const RotateUnavailableReasonSchema = v.pipe(
  v.pipe(
    v.picklist(['unsupported_scope', 'key_expired', 'not_allowed']),
    v.description(
      'Machine-readable reason why an API key cannot be rotated.\n\nThis is the single field shared across services to describe rotation eligibility. An absent\nreason (None) means the key can be rotated; any value means it cannot, and identifies why so\nconsumers (e.g. the dashboard rotate button) can show an appropriate message without hardcoding\nthe rules. Consumers should treat unknown values as "rotation unavailable".\n\nKey-state reasons depend on the key\'s own state (e.g. expiry) and are determined where the key\nlives, e.g. Albe. Permission-based reasons are request-scoped (they depend on who is asking) and can\nonly be determined where the acting user is known, e.g. the dashboard. When both apply, the\nkey-state reason wins.',
    ),
  ),
  v.metadata({ ref: 'RotateUnavailableReason' }),
)

export type RotateUnavailableReason = v.InferOutput<typeof RotateUnavailableReasonSchema>

export const ActionUnavailableRotateUnavailableReasonSchema = v.pipe(
  v.object({
    status: v.optional(v.literal('unavailable'), 'unavailable'),
    reason: v.optional(v.union([RotateUnavailableReasonSchema, v.null()])),
  }),
  v.metadata({ ref: 'ActionUnavailable_RotateUnavailableReason_' }),
)

export type ActionUnavailableRotateUnavailableReason = v.InferOutput<
  typeof ActionUnavailableRotateUnavailableReasonSchema
>

export const DeleteUnavailableReasonSchema = v.pipe(
  v.pipe(
    v.literal('not_allowed'),
    v.description(
      'Machine-readable reason why an API key cannot be deleted.\n\nDeletion eligibility currently turns on a single request-scoped permission: whether the acting\nuser may delete (archive) the key. The reason is therefore determined where the acting user is\nknown (e.g. the dashboard), not from the key\'s scope or state. Consumers should treat unknown\nvalues as "delete unavailable".',
    ),
  ),
  v.metadata({ ref: 'DeleteUnavailableReason' }),
)

export type DeleteUnavailableReason = v.InferOutput<typeof DeleteUnavailableReasonSchema>

export const ActionUnavailableDeleteUnavailableReasonSchema = v.pipe(
  v.object({
    status: v.optional(v.literal('unavailable'), 'unavailable'),
    reason: v.optional(v.union([DeleteUnavailableReasonSchema, v.null()])),
  }),
  v.metadata({ ref: 'ActionUnavailable_DeleteUnavailableReason_' }),
)

export type ActionUnavailableDeleteUnavailableReason = v.InferOutput<
  typeof ActionUnavailableDeleteUnavailableReasonSchema
>

export const APIKeyActionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rotate: v.union([
          v.union([
            v.intersect([ActionAvailableSchema, v.object({ status: v.literal('available') })]),
            v.intersect([
              ActionUnavailableRotateUnavailableReasonSchema,
              v.object({ status: v.literal('unavailable') }),
            ]),
          ]),
          v.null(),
        ]),
        delete: v.union([
          v.union([
            v.intersect([ActionAvailableSchema, v.object({ status: v.literal('available') })]),
            v.intersect([
              ActionUnavailableDeleteUnavailableReasonSchema,
              v.object({ status: v.literal('unavailable') }),
            ]),
          ]),
          v.null(),
        ]),
      }),
    ),
    v.description(
      'Per-action availability for an API key, keyed by action name.\n\nThis is the generic, reusable shape for surfacing what a viewer may do with a resource on\nget/list endpoints: each action maps to a value that is either available or unavailable with an\noptional reason code. Add fields here as more actions are exposed.\n\nEvery action is opt-in: fields default to ``None`` (the action is absent), and an absent action\nmeans "unavailable, with no specified reason". An action is only available when a producer\nexplicitly sets it to ``ActionAvailable``. This keeps permissions opt-in rather than opt-out, so\nforgetting to populate an action can never accidentally expose it.',
    ),
  ),
  v.metadata({ ref: 'APIKeyActions' }),
)

export type APIKeyActions = v.InferOutput<typeof APIKeyActionsSchema>

export const APIKeyProductSchema = v.pipe(
  v.picklist(['API', 'Mistral Code', 'Vibe']),
  v.metadata({ ref: 'APIKeyProduct' }),
)

export type APIKeyProduct = v.InferOutput<typeof APIKeyProductSchema>

export const APIKeyExtendedOUTSchema = v.pipe(
  v.object({
    key_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('API key ID.'),
    ),
    key: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Plaintext API key value. Only returned at creation time.'),
      v.metadata({ examples: ['HQSxfB7IaJRKNHRv0e5OAYJNO1h2Ug6Y'] }),
    ),
    name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Name of the API key.'),
      v.metadata({ examples: ['Production API Key'] }),
    ),
    hidden_key: v.pipe(
      v.string(),
      v.description('Masked API key value for display.'),
      v.metadata({ examples: ['HQSx...Ug6Y'] }),
    ),
    created_at: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Time when the API key was created.'),
    ),
    expiration_date: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Date when the API key expires.'),
    ),
    actions: v.pipe(
      APIKeyActionsSchema,
      v.description(
        'Per-action availability for this API key (e.g. whether it can be rotated or deleted).',
      ),
    ),
    workspace_id: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Workspace ID for the API key.'),
    ),
    workspace_name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Name of the Workspace for the API key.'),
      v.metadata({ examples: ['Product Team'] }),
    ),
    created_by: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('User or API key that created this API key.'),
      v.metadata({ examples: ['alice.martin@example.com'] }),
    ),
    user_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('ID of the user who owns the API key. Null for keys not owned by a user.'),
        v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
      ),
    ),
    service_account_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'ID of the service account that owns the API key. Null for keys not owned by a service account.',
        ),
        v.metadata({ examples: ['6d3f9a1c-2b7e-4c8a-9f10-1a2b3c4d5e6f'] }),
      ),
    ),
    product: v.pipe(
      v.union([APIKeyProductSchema, v.null()]),
      v.description('Product the API key belongs to.'),
    ),
    last_used: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Date when the API key was last used.'),
    ),
    can_delete: v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Whether you can delete this API key.'),
    ),
  }),
  v.metadata({ ref: 'APIKeyExtendedOUT' }),
)

export type APIKeyExtendedOUT = v.InferOutput<typeof APIKeyExtendedOUTSchema>

export const APIKeysExtendedOUTSchema = v.pipe(
  v.object({
    keys: v.pipe(v.array(APIKeyExtendedOUTSchema), v.description('API keys for the Organization.')),
  }),
  v.metadata({ ref: 'APIKeysExtendedOUT' }),
)

export type APIKeysExtendedOUT = v.InferOutput<typeof APIKeysExtendedOUTSchema>

export const APIKeyOUTSchema = v.pipe(
  v.object({
    key_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('API key ID.'),
    ),
    key: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Plaintext API key value. Only returned at creation time.'),
      v.metadata({ examples: ['HQSxfB7IaJRKNHRv0e5OAYJNO1h2Ug6Y'] }),
    ),
    name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Name of the API key.'),
      v.metadata({ examples: ['Production API Key'] }),
    ),
    hidden_key: v.pipe(
      v.string(),
      v.description('Masked API key value for display.'),
      v.metadata({ examples: ['HQSx...Ug6Y'] }),
    ),
    created_at: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Time when the API key was created.'),
    ),
    expiration_date: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Date when the API key expires.'),
    ),
    actions: v.pipe(
      APIKeyActionsSchema,
      v.description(
        'Per-action availability for this API key (e.g. whether it can be rotated or deleted).',
      ),
    ),
  }),
  v.metadata({ ref: 'APIKeyOUT' }),
)

export type APIKeyOUT = v.InferOutput<typeof APIKeyOUTSchema>

export const AdminCreateAPIKeyINSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        v.description('Optional name for the API key.'),
        v.metadata({ examples: ['Production API Key'] }),
      ),
    ),
    expiration: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Date when the API key should expire.'),
      ),
    ),
    workspace_uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Workspace ID for the API key.'),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the user the API key is created for.'),
    ),
  }),
  v.metadata({ ref: 'AdminCreateAPIKeyIN' }),
)

export type AdminCreateAPIKeyIN = v.InferOutput<typeof AdminCreateAPIKeyINSchema>

export const DeleteAPIKeyOUTSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description('API key deletion result message.'),
      v.metadata({ examples: ['API key deleted successfully'] }),
    ),
  }),
  v.metadata({ ref: 'DeleteAPIKeyOUT' }),
)

export type DeleteAPIKeyOUT = v.InferOutput<typeof DeleteAPIKeyOUTSchema>

export const AdminScimSyncTriggerOUTSchema = v.pipe(
  v.object({
    run_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the created SCIM synchronization run.'),
      v.metadata({ examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'] }),
    ),
  }),
  v.metadata({ ref: 'AdminScimSyncTriggerOUT' }),
)

export type AdminScimSyncTriggerOUT = v.InferOutput<typeof AdminScimSyncTriggerOUTSchema>

export const ScimSyncRunStatusSchema = v.pipe(
  v.picklist(['PENDING', 'RUNNING', 'SUCCESS', 'SKIPPED', 'FAILED']),
  v.metadata({ ref: 'ScimSyncRunStatus' }),
)

export type ScimSyncRunStatus = v.InferOutput<typeof ScimSyncRunStatusSchema>

export const AdminScimSyncActiveRunOUTSchema = v.pipe(
  v.object({
    run_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the already active SCIM synchronization run.'),
      v.metadata({ examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'] }),
    ),
    status: v.pipe(
      ScimSyncRunStatusSchema,
      v.description('Current lifecycle status of the active synchronization run.'),
      v.metadata({ examples: ['RUNNING'] }),
    ),
  }),
  v.metadata({ ref: 'AdminScimSyncActiveRunOUT' }),
)

export type AdminScimSyncActiveRunOUT = v.InferOutput<typeof AdminScimSyncActiveRunOUTSchema>

export const AdminScimSyncConfigSchema = v.pipe(
  v.object({
    delete_missing_groups: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Delete Organization groups that are absent from the SCIM provider.'),
      v.metadata({ examples: [false] }),
    ),
    deprovision_users: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Remove Organization users that are inactive or absent from the SCIM provider.',
      ),
      v.metadata({ examples: [false] }),
    ),
    sync_users: v.pipe(
      v.boolean(),
      v.description('Add users found in the SCIM provider to the Organization.'),
      v.metadata({ examples: [true] }),
    ),
    sync_groups: v.pipe(
      v.boolean(),
      v.description('Synchronize group metadata from the SCIM provider.'),
      v.metadata({ examples: [true] }),
    ),
    sync_memberships: v.pipe(
      v.boolean(),
      v.description('Synchronize additions and removals of users in SCIM groups.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'AdminScimSyncConfig' }),
)

export type AdminScimSyncConfig = v.InferOutput<typeof AdminScimSyncConfigSchema>

export const AdminScimSyncTriggerINSchema = v.pipe(
  v.object({
    dry_run: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Preview all synchronization changes without applying them.'),
      v.metadata({ examples: [true] }),
    ),
    sync_config: v.optional(
      v.pipe(
        v.union([AdminScimSyncConfigSchema, v.null()]),
        v.description(
          'Categories to synchronize. Required when dry_run is false; ignored for dry runs.',
        ),
        v.metadata({
          examples: [
            {
              delete_missing_groups: false,
              deprovision_users: false,
              sync_groups: true,
              sync_memberships: true,
              sync_users: true,
            },
          ],
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'AdminScimSyncTriggerIN' }),
)

export type AdminScimSyncTriggerIN = v.InferOutput<typeof AdminScimSyncTriggerINSchema>

export const ScimSyncUserRefOutSchema = v.pipe(
  v.object({
    uuid: v.pipe(v.string(), v.metadata({ examples: ['11111111-1111-4111-8111-000000000001'] })),
    userName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ada@example.com'] }))),
  }),
  v.metadata({ ref: 'ScimSyncUserRefOut' }),
)

export type ScimSyncUserRefOut = v.InferOutput<typeof ScimSyncUserRefOutSchema>

export const ScimSyncUserActionOutSchema = v.pipe(
  v.object({ user: ScimSyncUserRefOutSchema }),
  v.metadata({ ref: 'ScimSyncUserActionOut' }),
)

export type ScimSyncUserActionOut = v.InferOutput<typeof ScimSyncUserActionOutSchema>

export const ScimSyncUsersSummaryOutSchema = v.pipe(
  v.object({
    provision: v.array(ScimSyncUserActionOutSchema),
    deprovision: v.array(ScimSyncUserActionOutSchema),
  }),
  v.metadata({ ref: 'ScimSyncUsersSummaryOut' }),
)

export type ScimSyncUsersSummaryOut = v.InferOutput<typeof ScimSyncUsersSummaryOutSchema>

export const ScimSyncGroupRefOutSchema = v.pipe(
  v.object({
    uuid: v.pipe(v.string(), v.metadata({ examples: ['33333333-3333-4333-8333-000000000001'] })),
    groupName: v.pipe(v.string(), v.metadata({ examples: ['Platform Team'] })),
  }),
  v.metadata({ ref: 'ScimSyncGroupRefOut' }),
)

export type ScimSyncGroupRefOut = v.InferOutput<typeof ScimSyncGroupRefOutSchema>

export const ScimSyncGroupActionOutSchema = v.pipe(
  v.object({ group: ScimSyncGroupRefOutSchema }),
  v.metadata({ ref: 'ScimSyncGroupActionOut' }),
)

export type ScimSyncGroupActionOut = v.InferOutput<typeof ScimSyncGroupActionOutSchema>

export const ScimSyncGroupUpdateActionOutSchema = v.pipe(
  v.object({
    group: ScimSyncGroupRefOutSchema,
    previous_groupName: v.pipe(v.string(), v.metadata({ examples: ['Platform Engineering'] })),
  }),
  v.metadata({ ref: 'ScimSyncGroupUpdateActionOut' }),
)

export type ScimSyncGroupUpdateActionOut = v.InferOutput<typeof ScimSyncGroupUpdateActionOutSchema>

export const ScimSyncGroupsSummaryOutSchema = v.pipe(
  v.object({
    create: v.array(ScimSyncGroupActionOutSchema),
    update: v.array(ScimSyncGroupUpdateActionOutSchema),
    delete: v.array(ScimSyncGroupActionOutSchema),
  }),
  v.metadata({ ref: 'ScimSyncGroupsSummaryOut' }),
)

export type ScimSyncGroupsSummaryOut = v.InferOutput<typeof ScimSyncGroupsSummaryOutSchema>

export const ScimSyncMembershipActionOutSchema = v.pipe(
  v.object({
    group: ScimSyncGroupRefOutSchema,
    users_added: v.array(ScimSyncUserRefOutSchema),
    users_removed: v.array(ScimSyncUserRefOutSchema),
  }),
  v.metadata({ ref: 'ScimSyncMembershipActionOut' }),
)

export type ScimSyncMembershipActionOut = v.InferOutput<typeof ScimSyncMembershipActionOutSchema>

export const ScimSyncSummaryOutSchema = v.pipe(
  v.object({
    users: ScimSyncUsersSummaryOutSchema,
    groups: ScimSyncGroupsSummaryOutSchema,
    memberships: v.array(ScimSyncMembershipActionOutSchema),
  }),
  v.metadata({ ref: 'ScimSyncSummaryOut' }),
)

export type ScimSyncSummaryOut = v.InferOutput<typeof ScimSyncSummaryOutSchema>

export const AdminScimSyncRunOUTSchema = v.pipe(
  v.object({
    run_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the SCIM synchronization run.'),
      v.metadata({ examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'] }),
    ),
    status: v.pipe(
      ScimSyncRunStatusSchema,
      v.description('Current lifecycle status of the synchronization run.'),
      v.metadata({ examples: ['SUCCESS'] }),
    ),
    dry_run: v.pipe(
      v.boolean(),
      v.description('Whether the run only previewed changes.'),
      v.metadata({ examples: [true] }),
    ),
    sync_config: v.pipe(
      v.union([AdminScimSyncConfigSchema, v.null()]),
      v.description('Categories selected for this synchronization run.'),
      v.metadata({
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
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time at which the synchronization run was created.'),
      v.metadata({ examples: ['2026-07-28T10:00:00Z'] }),
    ),
    started_at: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Time at which processing started, if it has started.'),
      v.metadata({ examples: ['2026-07-28T10:00:01Z'] }),
    ),
    finished_at: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Time at which processing finished, if it has finished.'),
      v.metadata({ examples: ['2026-07-28T10:00:05Z'] }),
    ),
    summary: v.pipe(
      v.union([ScimSyncSummaryOutSchema, v.null()]),
      v.description(
        'Preview or result summary, available after the synchronization plan is built.',
      ),
    ),
    error_message: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Failure detail when the synchronization run could not complete.'),
    ),
  }),
  v.metadata({ ref: 'AdminScimSyncRunOUT' }),
)

export type AdminScimSyncRunOUT = v.InferOutput<typeof AdminScimSyncRunOUTSchema>

export const VibeActiveUsersStatSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17'] }),
    ),
    nb_active_users_total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [148] })),
    nb_active_users_cli: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [96] })),
    nb_active_users_acp: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [40] })),
    nb_active_users_programmatic: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ examples: [12] }),
    ),
  }),
  v.metadata({ ref: 'VibeActiveUsersStat' }),
)

export type VibeActiveUsersStat = v.InferOutput<typeof VibeActiveUsersStatSchema>

export const VibeConsumedTokensStatSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17'] }),
    ),
    model: v.pipe(v.string(), v.metadata({ examples: ['codestral-latest'] })),
    cached_tokens: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [128000] })),
    input_tokens: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [512000] })),
    output_tokens: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [98000] })),
  }),
  v.metadata({ ref: 'VibeConsumedTokensStat' }),
)

export type VibeConsumedTokensStat = v.InferOutput<typeof VibeConsumedTokensStatSchema>

export const VibeNextEditActiveUsersStatSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17'] }),
    ),
    nb_active_users: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [87] })),
  }),
  v.metadata({ ref: 'VibeNextEditActiveUsersStat' }),
)

export type VibeNextEditActiveUsersStat = v.InferOutput<typeof VibeNextEditActiveUsersStatSchema>

export const VibeNextEditModifiedLOCStatSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17'] }),
    ),
    lines_inserted: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4200] })),
    lines_deleted: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1800] })),
    lines_unchanged: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12000] })),
    lines_total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [18000] })),
  }),
  v.metadata({ ref: 'VibeNextEditModifiedLOCStat' }),
)

export type VibeNextEditModifiedLOCStat = v.InferOutput<typeof VibeNextEditModifiedLOCStatSchema>

export const VibeNextEditSuggestionStatSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17'] }),
    ),
    total_suggestions: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5400] })),
    outcome_accepted: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3100] })),
    outcome_rejected: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1500] })),
    outcome_timeout: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
    outcome_aborted: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [250] })),
    outcome_dismissed: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [150] })),
    force_generated_true: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [900] })),
    force_generated_false: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ examples: [4500] }),
    ),
    surface_widget: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2000] })),
    surface_ghost_text: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3400] })),
  }),
  v.metadata({ ref: 'VibeNextEditSuggestionStat' }),
)

export type VibeNextEditSuggestionStat = v.InferOutput<typeof VibeNextEditSuggestionStatSchema>

export const VibeOrganizationStatsOUTSchema = v.pipe(
  v.object({
    start_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Start of the queried window, as a Unix timestamp in seconds.'),
      v.metadata({ examples: [1764547200] }),
    ),
    end_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('End of the queried window, as a Unix timestamp in seconds.'),
      v.metadata({ examples: [1767225600] }),
    ),
    next_edit_suggestions: v.array(VibeNextEditSuggestionStatSchema),
    next_edit_active_users: v.array(VibeNextEditActiveUsersStatSchema),
    next_edit_modified_loc: v.array(VibeNextEditModifiedLOCStatSchema),
  }),
  v.metadata({ ref: 'VibeOrganizationStatsOUT' }),
)

export type VibeOrganizationStatsOUT = v.InferOutput<typeof VibeOrganizationStatsOUTSchema>

export const VibeSessionDurationStatSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17'] }),
    ),
    total_duration_hours: v.pipe(v.number(), v.metadata({ examples: [214.5] })),
  }),
  v.metadata({ ref: 'VibeSessionDurationStat' }),
)

export type VibeSessionDurationStat = v.InferOutput<typeof VibeSessionDurationStatSchema>

export const VibeSessionStatSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17'] }),
    ),
    nb_sessions: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [342] })),
    nb_sessions_cli: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [210] })),
    nb_sessions_acp: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [98] })),
    nb_sessions_programmatic: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ examples: [34] }),
    ),
  }),
  v.metadata({ ref: 'VibeSessionStat' }),
)

export type VibeSessionStat = v.InferOutput<typeof VibeSessionStatSchema>

export const VibeToolCallsByNameStatSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17'] }),
    ),
    tool_name: v.pipe(v.string(), v.metadata({ examples: ['run_command'] })),
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [342] })),
  }),
  v.metadata({ ref: 'VibeToolCallsByNameStat' }),
)

export type VibeToolCallsByNameStat = v.InferOutput<typeof VibeToolCallsByNameStatSchema>

export const VibeToolCallsStatSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17'] }),
    ),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [890] })),
    status_success: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [780] })),
    status_failure: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [62] })),
    status_skipped: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [48] })),
    approval_ask: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [120] })),
    approval_always: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [700] })),
    approval_never: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [70] })),
  }),
  v.metadata({ ref: 'VibeToolCallsStat' }),
)

export type VibeToolCallsStat = v.InferOutput<typeof VibeToolCallsStatSchema>

export const VibeUserPromptsStatSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17'] }),
    ),
    nb_prompts_total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2450] })),
    nb_prompts_cli: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1500] })),
    nb_prompts_acp: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [720] })),
    nb_prompts_programmatic: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ examples: [230] }),
    ),
  }),
  v.metadata({ ref: 'VibeUserPromptsStat' }),
)

export type VibeUserPromptsStat = v.InferOutput<typeof VibeUserPromptsStatSchema>

export const VibeWorkByAgentStatSchema = v.pipe(
  v.object({
    messages_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1543] })),
    files_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [87] })),
    images_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
    spreadsheets_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [15] })),
    unique_conversations_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ examples: [312] }),
    ),
    agent_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5d1f2a3b-4c5d-6e7f-8a9b-0c1d2e3f4a5b'] }),
    ),
    last_message_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17T10:25:07Z'] }),
    ),
    unique_users_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [64] })),
  }),
  v.metadata({ ref: 'VibeWorkByAgentStat' }),
)

export type VibeWorkByAgentStat = v.InferOutput<typeof VibeWorkByAgentStatSchema>

export const VibeWorkByAgentStatsOUTSchema = v.pipe(
  v.object({
    start_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Start of the queried window, as a Unix timestamp in seconds.'),
      v.metadata({ examples: [1764547200] }),
    ),
    end_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('End of the queried window, as a Unix timestamp in seconds.'),
      v.metadata({ examples: [1767225600] }),
    ),
    data: v.array(VibeWorkByAgentStatSchema),
  }),
  v.metadata({ ref: 'VibeWorkByAgentStatsOUT' }),
)

export type VibeWorkByAgentStatsOUT = v.InferOutput<typeof VibeWorkByAgentStatsOUTSchema>

export const VibeWorkByTimeStatSchema = v.pipe(
  v.object({
    messages_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1543] })),
    files_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [87] })),
    images_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
    spreadsheets_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [15] })),
    unique_conversations_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ examples: [312] }),
    ),
    time_bucket: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.metadata({ examples: ['2025-12-17T00:00:00Z'] }),
    ),
    unique_users_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [128] })),
    messages_to_agents_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ examples: [640] }),
    ),
    unique_agents_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
  }),
  v.metadata({ ref: 'VibeWorkByTimeStat' }),
)

export type VibeWorkByTimeStat = v.InferOutput<typeof VibeWorkByTimeStatSchema>

export const VibeWorkByTimeStatsOUTSchema = v.pipe(
  v.object({
    start_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Start of the queried window, as a Unix timestamp in seconds.'),
      v.metadata({ examples: [1764547200] }),
    ),
    end_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('End of the queried window, as a Unix timestamp in seconds.'),
      v.metadata({ examples: [1767225600] }),
    ),
    data: v.array(VibeWorkByTimeStatSchema),
  }),
  v.metadata({ ref: 'VibeWorkByTimeStatsOUT' }),
)

export type VibeWorkByTimeStatsOUT = v.InferOutput<typeof VibeWorkByTimeStatsOUTSchema>

export const VibeWorkByUserStatSchema = v.pipe(
  v.object({
    messages_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1543] })),
    files_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [87] })),
    images_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
    spreadsheets_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [15] })),
    unique_conversations_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ examples: [312] }),
    ),
    user_id: v.pipe(v.string(), v.metadata({ examples: ['9c0ab39f-0cd0-46cd-bd30-8bf2d50be5ce'] })),
    last_message_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2025-12-17T10:25:07Z'] }),
    ),
    unique_agents_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [8] })),
    messages_to_agents_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ examples: [214] }),
    ),
  }),
  v.metadata({ ref: 'VibeWorkByUserStat' }),
)

export type VibeWorkByUserStat = v.InferOutput<typeof VibeWorkByUserStatSchema>

export const VibeWorkByUserStatsOUTSchema = v.pipe(
  v.object({
    start_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Start of the queried window, as a Unix timestamp in seconds.'),
      v.metadata({ examples: [1764547200] }),
    ),
    end_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('End of the queried window, as a Unix timestamp in seconds.'),
      v.metadata({ examples: [1767225600] }),
    ),
    data: v.array(VibeWorkByUserStatSchema),
  }),
  v.metadata({ ref: 'VibeWorkByUserStatsOUT' }),
)

export type VibeWorkByUserStatsOUT = v.InferOutput<typeof VibeWorkByUserStatsOUTSchema>

export const VibeWorkspaceStatsOUTSchema = v.pipe(
  v.object({
    start_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Start of the queried window, as a Unix timestamp in seconds.'),
      v.metadata({ examples: [1764547200] }),
    ),
    end_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('End of the queried window, as a Unix timestamp in seconds.'),
      v.metadata({ examples: [1767225600] }),
    ),
    sessions: v.array(VibeSessionStatSchema),
    user_prompts: v.array(VibeUserPromptsStatSchema),
    active_users: v.array(VibeActiveUsersStatSchema),
    consumed_tokens: v.array(VibeConsumedTokensStatSchema),
    tool_calls: v.array(VibeToolCallsStatSchema),
    tool_calls_by_name: v.array(VibeToolCallsByNameStatSchema),
    session_durations: v.array(VibeSessionDurationStatSchema),
  }),
  v.metadata({ ref: 'VibeWorkspaceStatsOUT' }),
)

export type VibeWorkspaceStatsOUT = v.InferOutput<typeof VibeWorkspaceStatsOUTSchema>

export const ResponseBaseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['cmpl-e5cc70bb28c444948073e77776eb30ef'] })),
      object: v.pipe(v.string(), v.metadata({ examples: ['chat.completion'] })),
      model: v.pipe(v.string(), v.metadata({ examples: ['mistral-small-latest'] })),
      usage: UsageInfoSchema,
    }),
  ),
  v.metadata({ ref: 'ResponseBase' }),
)

export type ResponseBase = v.InferOutput<typeof ResponseBaseSchema>

export const DeltaMessageSchema = v.pipe(
  v.partial(
    v.object({
      role: v.union([v.string(), v.null()]),
      content: v.union([v.string(), v.null(), v.array(ContentChunkSchema)]),
      tool_calls: v.union([v.null(), v.array(ToolCallSchema)]),
      tool_call_id: v.union([v.string(), v.null()]),
      index: v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
        v.description(
          'If the completion returns multiple messages, this is to specify which message this delta is for.',
        ),
      ),
      metadata: v.union([v.any(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'DeltaMessage' }),
)

export type DeltaMessage = v.InferOutput<typeof DeltaMessageSchema>

export const ChatCompletionResponseTokenLogprobsSchema = v.pipe(
  v.object({
    token: v.string(),
    logprob: v.number(),
    bytes: v.array(v.pipe(v.number(), v.integer())),
    token_id: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'ChatCompletionResponseTokenLogprobs' }),
)

export type ChatCompletionResponseTokenLogprobs = v.InferOutput<
  typeof ChatCompletionResponseTokenLogprobsSchema
>

export const ChatCompletionResponseTokenLogprobsTopKSchema = v.pipe(
  v.object({
    token: v.string(),
    logprob: v.number(),
    bytes: v.array(v.pipe(v.number(), v.integer())),
    token_id: v.pipe(v.number(), v.integer()),
    top_logprobs: v.optional(
      v.union([v.array(ChatCompletionResponseTokenLogprobsSchema), v.null()]),
    ),
  }),
  v.metadata({ ref: 'ChatCompletionResponseTokenLogprobsTopK' }),
)

export type ChatCompletionResponseTokenLogprobsTopK = v.InferOutput<
  typeof ChatCompletionResponseTokenLogprobsTopKSchema
>

export const ChatCompletionResponseChoiceLogprobsSchema = v.pipe(
  v.object({ content: v.array(ChatCompletionResponseTokenLogprobsTopKSchema) }),
  v.metadata({ ref: 'ChatCompletionResponseChoiceLogprobs' }),
)

export type ChatCompletionResponseChoiceLogprobs = v.InferOutput<
  typeof ChatCompletionResponseChoiceLogprobsSchema
>

export const ChatCompletionChoiceSchema = v.pipe(
  v.object({
    index: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    message: v.optional(AssistantMessageSchema),
    messages: v.optional(v.array(DeltaMessageSchema)),
    finish_reason: v.pipe(
      v.picklist(['stop', 'length', 'model_length', 'error', 'tool_calls']),
      v.metadata({ examples: ['stop'] }),
    ),
    logprobs: v.optional(v.union([ChatCompletionResponseChoiceLogprobsSchema, v.null()])),
    prompt_logprobs: v.optional(v.union([ChatCompletionResponseChoiceLogprobsSchema, v.null()])),
  }),
  v.metadata({ ref: 'ChatCompletionChoice' }),
)

export type ChatCompletionChoice = v.InferOutput<typeof ChatCompletionChoiceSchema>

export const ChatCompletionResponseBaseSchema = v.pipe(
  v.intersect([
    ResponseBaseSchema,
    v.partial(
      v.object({
        created: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1702256327] })),
      }),
    ),
  ]),
  v.metadata({ ref: 'ChatCompletionResponseBase' }),
)

export type ChatCompletionResponseBase = v.InferOutput<typeof ChatCompletionResponseBaseSchema>

export const ChatCompletionResponseSchema = v.pipe(
  v.intersect([
    ChatCompletionResponseBaseSchema,
    v.pipe(
      v.looseObject({ choices: v.array(ChatCompletionChoiceSchema) }),
      v.check((input) =>
        ['id', 'object', 'data', 'model', 'usage', 'created'].every((key) => key in input),
      ),
    ),
  ]),
  v.metadata({ ref: 'ChatCompletionResponse' }),
)

export type ChatCompletionResponse = v.InferOutput<typeof ChatCompletionResponseSchema>

export const FIMCompletionResponseSchema = v.pipe(
  v.intersect([
    ChatCompletionResponseSchema,
    v.partial(
      v.object({ model: v.pipe(v.string(), v.metadata({ examples: ['codestral-latest'] })) }),
    ),
  ]),
  v.metadata({ ref: 'FIMCompletionResponse' }),
)

export type FIMCompletionResponse = v.InferOutput<typeof FIMCompletionResponseSchema>

export const EmbeddingResponseDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        object: v.pipe(v.string(), v.metadata({ examples: ['embedding'] })),
        embedding: v.pipe(v.array(v.number()), v.metadata({ examples: [[0.1, 0.2, 0.3]] })),
        index: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      }),
    ),
    v.metadata({
      examples: [
        { object: 'embedding', embedding: [0.1, 0.2, 0.3], index: 0 },
        { object: 'embedding', embedding: [0.4, 0.5, 0.6], index: 1 },
      ],
    }),
  ),
  v.metadata({ ref: 'EmbeddingResponseData' }),
)

export type EmbeddingResponseData = v.InferOutput<typeof EmbeddingResponseDataSchema>

export const EmbeddingResponseSchema = v.pipe(
  v.intersect([
    ResponseBaseSchema,
    v.pipe(
      v.looseObject({ data: v.array(EmbeddingResponseDataSchema) }),
      v.check((input) => ['id', 'object', 'model', 'usage'].every((key) => key in input)),
    ),
  ]),
  v.metadata({ ref: 'EmbeddingResponse' }),
)

export type EmbeddingResponse = v.InferOutput<typeof EmbeddingResponseSchema>

export const CompletionResponseStreamChoiceSchema = v.pipe(
  v.object({
    index: v.pipe(v.number(), v.integer()),
    delta: DeltaMessageSchema,
    finish_reason: v.nullable(v.picklist(['stop', 'length', 'error', 'tool_calls'])),
    logprobs: v.optional(v.union([ChatCompletionResponseChoiceLogprobsSchema, v.null()])),
    prompt_logprobs: v.optional(v.union([ChatCompletionResponseChoiceLogprobsSchema, v.null()])),
  }),
  v.metadata({ ref: 'CompletionResponseStreamChoice' }),
)

export type CompletionResponseStreamChoice = v.InferOutput<
  typeof CompletionResponseStreamChoiceSchema
>

export const CompletionChunkSchema = v.pipe(
  v.object({
    id: v.string(),
    object: v.optional(v.string()),
    created: v.optional(v.pipe(v.number(), v.integer())),
    model: v.string(),
    usage: v.optional(UsageInfoSchema),
    choices: v.array(CompletionResponseStreamChoiceSchema),
  }),
  v.metadata({ ref: 'CompletionChunk' }),
)

export type CompletionChunk = v.InferOutput<typeof CompletionChunkSchema>

export const CompletionEventSchema = v.pipe(
  v.object({ data: CompletionChunkSchema }),
  v.metadata({ ref: 'CompletionEvent' }),
)

export type CompletionEvent = v.InferOutput<typeof CompletionEventSchema>

export const SpeechStreamEventTypesSchema = v.pipe(
  v.picklist(['speech.audio.delta', 'speech.audio.done']),
  v.metadata({ ref: 'SpeechStreamEventTypes' }),
)

export type SpeechStreamEventTypes = v.InferOutput<typeof SpeechStreamEventTypesSchema>

export const SummaryChunkSchema = v.pipe(
  v.pipe(v.object({ content: v.string() }), v.description('Regular content.')),
  v.metadata({ ref: 'SummaryChunk' }),
)

export type SummaryChunk = v.InferOutput<typeof SummaryChunkSchema>

export const SummaryErrorSchema = v.pipe(
  v.pipe(
    v.object({ error: v.string() }),
    v.description('If an error is encountered while streaming responses this is returned.'),
  ),
  v.metadata({ ref: 'SummaryError' }),
)

export type SummaryError = v.InferOutput<typeof SummaryErrorSchema>

export const SummaryStatus1Schema = v.pipe(
  v.picklist(['handwritten', 'generated', 'generated_confirmed']),
  v.metadata({ ref: 'SummaryStatus1' }),
)

export type SummaryStatus1 = v.InferOutput<typeof SummaryStatus1Schema>

export const SummaryMetadataSchema = v.pipe(
  v.pipe(
    v.object({ status: SummaryStatus1Schema, translated: v.boolean() }),
    v.description('Summary content. Expected to be the first value returned.'),
  ),
  v.metadata({ ref: 'SummaryMetadata' }),
)

export type SummaryMetadata = v.InferOutput<typeof SummaryMetadataSchema>

export const DeleteModelResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the deleted model.'),
      v.metadata({ examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'] }),
    ),
    object: v.pipe(
      v.optional(v.string(), 'model'),
      v.description('The object type that was deleted.'),
    ),
    deleted: v.pipe(
      v.optional(v.boolean(), true),
      v.description('The deletion status.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'DeleteModelResponse' }),
)

export type DeleteModelResponse = v.InferOutput<typeof DeleteModelResponseSchema>

export const CreateRealtimeSessionResponseSchema = v.pipe(
  v.object({
    object: v.optional(v.literal('client.session'), 'client.session'),
    purpose: ClientSessionPurposeSchema,
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    client_secret: ClientSecretSchema,
  }),
  v.metadata({ ref: 'CreateRealtimeSessionResponse' }),
)

export type CreateRealtimeSessionResponse = v.InferOutput<
  typeof CreateRealtimeSessionResponseSchema
>

export const CreateRealtimeSessionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      purpose: v.optional(v.literal('realtime'), 'realtime'),
      model: v.pipe(v.string(), v.minCodePoints(1)),
      ttl_seconds: v.optional(v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()])),
      metadata: v.optional(
        v.pipe(
          v.union([MetadataDictSchema, v.null()]),
          v.description(
            'Request metadata applied to the realtime session, as if sent in the `x-metadata` header.',
          ),
        ),
      ),
    }),
    v.description('Payload used to create realtime client sessions.'),
  ),
  v.metadata({ ref: 'CreateRealtimeSessionRequest' }),
)

export type CreateRealtimeSessionRequest = v.InferOutput<typeof CreateRealtimeSessionRequestSchema>

export const CreateServiceAccountRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(4096)), v.null()])),
    role_ids: v.pipe(
      v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.maxLength(16),
        ),
        [],
      ),
      v.description(
        'Workspace role UUIDs to assign. Omitted or empty lists default to member, which grants no role permissions. Workspace-wide sharing may still grant access.',
      ),
    ),
  }),
  v.metadata({ ref: 'CreateServiceAccountRequest' }),
)

export type CreateServiceAccountRequest = v.InferOutput<typeof CreateServiceAccountRequestSchema>

export const AssignableServiceAccountRoleSchema = v.pipe(
  v.pipe(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
      description: v.string(),
      is_custom_role: v.boolean(),
    }),
    v.description('A workspace role that may be assigned to a service account.'),
  ),
  v.metadata({ ref: 'AssignableServiceAccountRole' }),
)

export type AssignableServiceAccountRole = v.InferOutput<typeof AssignableServiceAccountRoleSchema>

export const ListAssignableServiceAccountRolesResponseSchema = v.pipe(
  v.object({ items: v.array(AssignableServiceAccountRoleSchema) }),
  v.metadata({ ref: 'ListAssignableServiceAccountRolesResponse' }),
)

export type ListAssignableServiceAccountRolesResponse = v.InferOutput<
  typeof ListAssignableServiceAccountRolesResponseSchema
>

export const ServiceAccountSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    customer_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    organization_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    description: v.union([v.string(), v.null()]),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  }),
  v.metadata({ ref: 'ServiceAccount' }),
)

export type ServiceAccount = v.InferOutput<typeof ServiceAccountSchema>

export const ListServiceAccountsResponseSchema = v.pipe(
  v.object({ items: v.array(ServiceAccountSchema) }),
  v.metadata({ ref: 'ListServiceAccountsResponse' }),
)

export type ListServiceAccountsResponse = v.InferOutput<typeof ListServiceAccountsResponseSchema>

export const ServiceAccountRoleSchema = v.pipe(
  v.pipe(
    v.object({
      role_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    v.description('A single workspace-role binding held by a service account.'),
  ),
  v.metadata({ ref: 'ServiceAccountRole' }),
)

export type ServiceAccountRole = v.InferOutput<typeof ServiceAccountRoleSchema>

export const ListServiceAccountRolesResponseSchema = v.pipe(
  v.object({ items: v.array(ServiceAccountRoleSchema) }),
  v.metadata({ ref: 'ListServiceAccountRolesResponse' }),
)

export type ListServiceAccountRolesResponse = v.InferOutput<
  typeof ListServiceAccountRolesResponseSchema
>

export const SetServiceAccountRolesRequestSchema = v.pipe(
  v.pipe(
    v.object({
      role_ids: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(16),
        ),
        v.description(
          'Workspace role UUIDs to assign. Required and non-empty; omitted or empty lists return 422. Select member explicitly for no role-granted permissions; workspace-wide sharing may still grant access.',
        ),
        v.metadata({ examples: [['7e69e493-caf6-4671-af60-84951754d9fc']] }),
      ),
    }),
    v.description('Request body for replacing the workspace roles assigned to a service account.'),
  ),
  v.metadata({ ref: 'SetServiceAccountRolesRequest' }),
)

export type SetServiceAccountRolesRequest = v.InferOutput<
  typeof SetServiceAccountRolesRequestSchema
>

export const UpdateServiceAccountRequestSchema = v.pipe(
  v.partial(
    v.object({ description: v.union([v.pipe(v.string(), v.maxCodePoints(4096)), v.null()]) }),
  ),
  v.metadata({ ref: 'UpdateServiceAccountRequest' }),
)

export type UpdateServiceAccountRequest = v.InferOutput<typeof UpdateServiceAccountRequestSchema>

export const CreateAgentRequestSchema = v.pipe(
  v.strictObject({
    instructions: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Instruction prompt the model will follow during the conversation.'),
      ),
    ),
    tools: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
            v.intersect([WebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
            v.intersect([
              WebSearchPremiumToolSchema,
              v.object({ type: v.literal('web_search_premium') }),
            ]),
            v.intersect([
              CodeInterpreterToolSchema,
              v.object({ type: v.literal('code_interpreter') }),
            ]),
            v.intersect([
              ImageGenerationToolSchema,
              v.object({ type: v.literal('image_generation') }),
            ]),
            v.intersect([
              DocumentLibraryToolSchema,
              v.object({ type: v.literal('document_library') }),
            ]),
            v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
          ]),
        ),
        v.description('List of tools which are available to the model during the conversation.'),
      ),
    ),
    completion_args: v.optional(
      v.pipe(
        CompletionArgsSchema,
        v.description(
          'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
        ),
      ),
    ),
    guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
    model: v.string(),
    name: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    handoffs: v.optional(v.union([v.pipe(v.array(v.string()), v.minLength(1)), v.null()])),
    metadata: v.optional(v.union([MetadataDictSchema, v.null()])),
    version_message: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()])),
  }),
  v.metadata({ ref: 'CreateAgentRequest' }),
)

export type CreateAgentRequest = v.InferOutput<typeof CreateAgentRequestSchema>

export const UpdateAgentRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      instructions: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Instruction prompt the model will follow during the conversation.'),
      ),
      tools: v.pipe(
        v.array(
          v.union([
            v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
            v.intersect([WebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
            v.intersect([
              WebSearchPremiumToolSchema,
              v.object({ type: v.literal('web_search_premium') }),
            ]),
            v.intersect([
              CodeInterpreterToolSchema,
              v.object({ type: v.literal('code_interpreter') }),
            ]),
            v.intersect([
              ImageGenerationToolSchema,
              v.object({ type: v.literal('image_generation') }),
            ]),
            v.intersect([
              DocumentLibraryToolSchema,
              v.object({ type: v.literal('document_library') }),
            ]),
            v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
          ]),
        ),
        v.description('List of tools which are available to the model during the conversation.'),
      ),
      completion_args: v.pipe(
        CompletionArgsSchema,
        v.description(
          'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
        ),
      ),
      guardrails: v.union([v.array(GuardrailConfigSchema), v.null()]),
      model: v.union([v.string(), v.null()]),
      name: v.union([v.string(), v.null()]),
      description: v.union([v.string(), v.null()]),
      handoffs: v.union([v.pipe(v.array(v.string()), v.minLength(1)), v.null()]),
      deployment_chat: v.union([v.boolean(), v.null()]),
      metadata: v.union([MetadataDictSchema, v.null()]),
      version_message: v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()]),
    }),
  ),
  v.metadata({ ref: 'UpdateAgentRequest' }),
)

export type UpdateAgentRequest = v.InferOutput<typeof UpdateAgentRequestSchema>

export const CreateFileResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier of the file.'),
      v.metadata({ examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'] }),
    ),
    object: v.pipe(
      v.string(),
      v.description('The object type, which is always "file".'),
      v.metadata({ examples: ['file'] }),
    ),
    bytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The size of the file, in bytes.'),
      v.metadata({ examples: [13000] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The UNIX timestamp (in seconds) of the event.'),
      v.metadata({ examples: [1716963433] }),
    ),
    filename: v.pipe(
      v.string(),
      v.description('The name of the uploaded file.'),
      v.metadata({ examples: ['files_upload.jsonl'] }),
    ),
    purpose: v.pipe(
      FilePurposeSchema,
      v.description(
        'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
      ),
      v.metadata({ examples: ['fine-tune', 'ocr', 'batch', 'audio'] }),
    ),
    sample_type: SampleTypeSchema,
    num_lines: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    mimetype: v.optional(v.union([v.string(), v.null()])),
    source: SourceSchema,
    signature: v.optional(v.union([v.string(), v.null()])),
    expires_at: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    visibility: v.optional(v.union([FileVisibilitySchema, v.null()])),
  }),
  v.metadata({ ref: 'CreateFileResponse' }),
)

export type CreateFileResponse = v.InferOutput<typeof CreateFileResponseSchema>

export const ListFilesResponseSchema = v.pipe(
  v.object({
    data: v.array(FileSchemaSchema),
    object: v.string(),
    total: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  }),
  v.metadata({ ref: 'ListFilesResponse' }),
)

export type ListFilesResponse = v.InferOutput<typeof ListFilesResponseSchema>

export const GetFileResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier of the file.'),
      v.metadata({ examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'] }),
    ),
    object: v.pipe(
      v.string(),
      v.description('The object type, which is always "file".'),
      v.metadata({ examples: ['file'] }),
    ),
    bytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The size of the file, in bytes.'),
      v.metadata({ examples: [13000] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The UNIX timestamp (in seconds) of the event.'),
      v.metadata({ examples: [1716963433] }),
    ),
    filename: v.pipe(
      v.string(),
      v.description('The name of the uploaded file.'),
      v.metadata({ examples: ['files_upload.jsonl'] }),
    ),
    purpose: v.pipe(
      FilePurposeSchema,
      v.description(
        'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
      ),
      v.metadata({ examples: ['fine-tune', 'ocr', 'batch', 'audio'] }),
    ),
    sample_type: SampleTypeSchema,
    num_lines: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    mimetype: v.optional(v.union([v.string(), v.null()])),
    source: SourceSchema,
    signature: v.optional(v.union([v.string(), v.null()])),
    expires_at: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    visibility: v.optional(v.union([FileVisibilitySchema, v.null()])),
    deleted: v.boolean(),
  }),
  v.metadata({ ref: 'GetFileResponse' }),
)

export type GetFileResponse = v.InferOutput<typeof GetFileResponseSchema>

export const DeleteFileResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the deleted file.'),
      v.metadata({ examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'] }),
    ),
    object: v.pipe(
      v.string(),
      v.description('The object type that was deleted'),
      v.metadata({ examples: ['file'] }),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description('The deletion status.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ ref: 'DeleteFileResponse' }),
)

export type DeleteFileResponse = v.InferOutput<typeof DeleteFileResponseSchema>

export const GetSignedUrlResponseSchema = v.pipe(
  v.object({ url: v.string() }),
  v.metadata({ ref: 'GetSignedUrlResponse' }),
)

export type GetSignedUrlResponse = v.InferOutput<typeof GetSignedUrlResponseSchema>

export const FineTunedModelCapabilitiesSchema = v.pipe(
  v.object({
    completion_chat: v.optional(v.boolean(), true),
    completion_fim: v.optional(v.boolean(), false),
    function_calling: v.optional(v.boolean(), false),
    fine_tuning: v.optional(v.boolean(), false),
    classification: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'FineTunedModelCapabilities' }),
)

export type FineTunedModelCapabilities = v.InferOutput<typeof FineTunedModelCapabilitiesSchema>

export const ClassifierTargetResultSchema = v.pipe(
  v.object({
    name: v.string(),
    labels: v.array(v.string()),
    weight: v.number(),
    loss_function: FTClassifierLossFunctionSchema,
  }),
  v.metadata({ ref: 'ClassifierTargetResult' }),
)

export type ClassifierTargetResult = v.InferOutput<typeof ClassifierTargetResultSchema>

export const ClassifierFineTunedModelSchema = v.pipe(
  v.object({
    id: v.string(),
    object: v.optional(v.literal('model'), 'model'),
    created: v.pipe(v.number(), v.integer()),
    owned_by: v.string(),
    workspace_id: v.string(),
    root: v.string(),
    root_version: v.string(),
    archived: v.boolean(),
    name: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
    capabilities: FineTunedModelCapabilitiesSchema,
    max_context_length: v.optional(v.pipe(v.number(), v.integer()), 32768),
    aliases: v.optional(v.array(v.string()), []),
    job: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
    classifier_targets: v.array(ClassifierTargetResultSchema),
    model_type: v.optional(v.literal('classifier'), 'classifier'),
  }),
  v.metadata({ ref: 'ClassifierFineTunedModel' }),
)

export type ClassifierFineTunedModel = v.InferOutput<typeof ClassifierFineTunedModelSchema>

export const CompletionFineTunedModelSchema = v.pipe(
  v.object({
    id: v.string(),
    object: v.optional(v.literal('model'), 'model'),
    created: v.pipe(v.number(), v.integer()),
    owned_by: v.string(),
    workspace_id: v.string(),
    root: v.string(),
    root_version: v.string(),
    archived: v.boolean(),
    name: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
    capabilities: FineTunedModelCapabilitiesSchema,
    max_context_length: v.optional(v.pipe(v.number(), v.integer()), 32768),
    aliases: v.optional(v.array(v.string()), []),
    job: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
    model_type: v.optional(v.literal('completion'), 'completion'),
  }),
  v.metadata({ ref: 'CompletionFineTunedModel' }),
)

export type CompletionFineTunedModel = v.InferOutput<typeof CompletionFineTunedModelSchema>

export const UpdateModelRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.union([v.string(), v.null()]),
      description: v.union([v.string(), v.null()]),
    }),
  ),
  v.metadata({ ref: 'UpdateModelRequest' }),
)

export type UpdateModelRequest = v.InferOutput<typeof UpdateModelRequestSchema>

export const ArchiveModelResponseSchema = v.pipe(
  v.object({
    id: v.string(),
    object: v.optional(v.literal('model'), 'model'),
    archived: v.optional(v.boolean(), true),
  }),
  v.metadata({ ref: 'ArchiveModelResponse' }),
)

export type ArchiveModelResponse = v.InferOutput<typeof ArchiveModelResponseSchema>

export const UnarchiveModelResponseSchema = v.pipe(
  v.object({
    id: v.string(),
    object: v.optional(v.literal('model'), 'model'),
    archived: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'UnarchiveModelResponse' }),
)

export type UnarchiveModelResponse = v.InferOutput<typeof UnarchiveModelResponseSchema>

export const BatchJobSchema = v.pipe(
  v.object({
    id: v.string(),
    object: v.optional(v.literal('batch'), 'batch'),
    input_files: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    metadata: v.optional(v.union([v.any(), v.null()])),
    endpoint: v.string(),
    model: v.optional(v.union([v.string(), v.null()])),
    agent_id: v.optional(v.union([v.string(), v.null()])),
    output_file: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
    error_file: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
    ),
    errors: v.array(BatchErrorSchema),
    outputs: v.optional(v.union([v.array(v.any()), v.null()])),
    status: BatchJobStatusSchema,
    created_at: v.pipe(v.number(), v.integer()),
    total_requests: v.pipe(v.number(), v.integer()),
    completed_requests: v.pipe(v.number(), v.integer()),
    succeeded_requests: v.pipe(v.number(), v.integer()),
    failed_requests: v.pipe(v.number(), v.integer()),
    started_at: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    completed_at: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  }),
  v.metadata({ ref: 'BatchJob' }),
)

export type BatchJob = v.InferOutput<typeof BatchJobSchema>

export const ListBatchJobsResponseSchema = v.pipe(
  v.object({
    data: v.optional(v.array(BatchJobSchema), []),
    object: v.optional(v.literal('list'), 'list'),
    total: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'ListBatchJobsResponse' }),
)

export type ListBatchJobsResponse = v.InferOutput<typeof ListBatchJobsResponseSchema>

export const CreateBatchJobRequestSchema = v.pipe(
  v.object({
    input_files: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.null(),
        ]),
        v.description(
          'A list of `.jsonl` files for batch inference.\nEach line must be a JSON object with a `body` field containing the request payload:\n```json\n{"custom_id": "0", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French cheese?"}]}}\n{"custom_id": "1", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French wine?"}]}}\n```',
        ),
      ),
    ),
    requests: v.optional(
      v.union([v.pipe(v.array(BatchRequestSchema), v.maxLength(10000)), v.null()]),
    ),
    endpoint: v.pipe(
      ApiEndpointSchema,
      v.description('The endpoint to be used for batch inference.'),
      v.metadata({ examples: ['/v1/chat/completions', '/v1/embeddings', '/v1/fim/completions'] }),
    ),
    model: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The model to be used for batch inference.'),
        v.metadata({ examples: ['mistral-small-latest', 'mistral-medium-latest'] }),
      ),
    ),
    agent_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'In case you want to use a specific agent from the **deprecated** agents api for batch inference, you can specify the agent ID here.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.union([
          v.record(v.string(), v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
          v.null(),
        ]),
        v.description('The metadata of your choice to be associated with the batch inference job.'),
      ),
    ),
    timeout_hours: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(168)), 24),
      v.description('The timeout in hours for the batch inference job.'),
    ),
  }),
  v.metadata({ ref: 'CreateBatchJobRequest' }),
)

export type CreateBatchJobRequest = v.InferOutput<typeof CreateBatchJobRequestSchema>

export const DeleteBatchJobResponseSchema = v.pipe(
  v.object({
    id: v.string(),
    object: v.optional(v.literal('batch'), 'batch'),
    deleted: v.optional(v.boolean(), true),
  }),
  v.metadata({ ref: 'DeleteBatchJobResponse' }),
)

export type DeleteBatchJobResponse = v.InferOutput<typeof DeleteBatchJobResponseSchema>

export const DocumentSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    library_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    hash: v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true })),
    mime_type: v.union([v.string(), v.null()]),
    extension: v.union([v.string(), v.null()]),
    size: v.union([v.pipe(v.number(), v.integer()), v.null()]),
    name: v.string(),
    summary: v.optional(v.union([v.string(), v.null()])),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    last_processed_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    number_of_pages: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    process_status: v.pipe(
      ProcessStatusSchema,
      v.description('Processing status of the document. '),
    ),
    uploaded_by_id: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
    uploaded_by_type: v.string(),
    tokens_processing_main_content: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.metadata({ deprecated: true }),
      ),
    ),
    tokens_processing_summary: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.metadata({ deprecated: true }),
      ),
    ),
    url: v.optional(v.union([v.string(), v.null()])),
    attributes: v.optional(v.union([v.any(), v.null()])),
    expires_at: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('If set, the document will be automatically deleted after this date.'),
      ),
    ),
    processing_status: v.pipe(v.string(), v.metadata({ deprecated: true, readOnly: true })),
    tokens_processing_total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const UpdateDocumentRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      attributes: v.union([
        v.record(
          v.string(),
          v.union([
            v.boolean(),
            v.string(),
            v.pipe(v.number(), v.integer()),
            v.number(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.array(v.string()),
            v.array(v.pipe(v.number(), v.integer())),
            v.array(v.number()),
            v.array(v.boolean()),
          ]),
        ),
        v.null(),
      ]),
      expires_at: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('If set, the document will be automatically deleted after this date.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateDocumentRequest' }),
)

export type UpdateDocumentRequest = v.InferOutput<typeof UpdateDocumentRequestSchema>

export const CreateLibraryRequestSchema = v.pipe(
  v.object({
    name: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    chunk_size: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(256), v.maxValue(32768)), v.null()]),
        v.description(
          'The size of the chunks (in characters) to split document text into. Must be between 256 and 32768.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    owner_type: v.optional(
      v.pipe(
        v.union([v.picklist(['User', 'Workspace']), v.null()]),
        v.description(
          "Determines who owns the created library. 'User' creates a private library accessible only to its owner. 'Workspace' creates a library shared with the workspace. Defaults to 'Workspace' for API key sessions. Only API keys with the 'Private and shared connectors' connector access scope can create private, user-owned libraries.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateLibraryRequest' }),
)

export type CreateLibraryRequest = v.InferOutput<typeof CreateLibraryRequestSchema>

export const UpdateLibraryRequestSchema = v.pipe(
  v.partial(v.object({ name: v.string(), description: v.union([v.string(), v.null()]) })),
  v.metadata({ ref: 'UpdateLibraryRequest' }),
)

export type UpdateLibraryRequest = v.InferOutput<typeof UpdateLibraryRequestSchema>

export const LibrarySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    owner_id: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
    owner_type: v.string(),
    total_size: v.pipe(v.number(), v.integer()),
    nb_documents: v.pipe(v.number(), v.integer()),
    chunk_size: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.metadata({ deprecated: true }),
    ),
    emoji: v.optional(v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true }))),
    description: v.optional(v.union([v.string(), v.null()])),
    generated_description: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true })),
    ),
    explicit_user_members_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.metadata({ deprecated: true }),
      ),
    ),
    explicit_workspace_members_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.metadata({ deprecated: true }),
      ),
    ),
    org_sharing_role: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true })),
    ),
    generated_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Generated Name'),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'Library' }),
)

export type Library = v.InferOutput<typeof LibrarySchema>

export const ListDocumentsResponseSchema = v.pipe(
  v.object({ pagination: PaginationInfoSchema, data: v.array(DocumentSchema) }),
  v.metadata({ ref: 'ListDocumentsResponse' }),
)

export type ListDocumentsResponse = v.InferOutput<typeof ListDocumentsResponseSchema>

export const ListLibrariesResponseSchema = v.pipe(
  v.object({
    pagination: v.optional(
      v.pipe(
        v.union([PaginationInfoSchema, v.null()]),
        v.description(
          'Deprecated: offset pagination metadata. Only returned for requests using the deprecated `page` parameter; omitted when `page_token` is used. Use `next_page_token` instead — this field will be removed once offset paging is retired.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    data: v.array(LibrarySchema),
    next_page_token: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Opaque continuation token for the next page. Pass it back as `page_token` to fetch the next page. Null when there are no more results. Prefer this over the deprecated offset `page` parameter.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ListLibrariesResponse' }),
)

export type ListLibrariesResponse = v.InferOutput<typeof ListLibrariesResponseSchema>

export const SharingSchema = v.pipe(
  v.object({
    library_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.metadata({ deprecated: true }),
      ),
    ),
    org_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ deprecated: true }),
    ),
    role: v.string(),
    share_with_type: v.string(),
    share_with_uuid: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  }),
  v.metadata({ ref: 'Sharing' }),
)

export type Sharing = v.InferOutput<typeof SharingSchema>

export const ListSharingResponseSchema = v.pipe(
  v.object({ data: v.array(SharingSchema) }),
  v.metadata({ ref: 'ListSharingResponse' }),
)

export type ListSharingResponse = v.InferOutput<typeof ListSharingResponseSchema>

export const ProcessingStatusSchema = v.pipe(
  v.object({
    document_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    process_status: v.pipe(
      ProcessStatusSchema,
      v.description('Processing status of the document.'),
    ),
    processing_status: v.pipe(v.string(), v.metadata({ deprecated: true, readOnly: true })),
  }),
  v.metadata({ ref: 'ProcessingStatus' }),
)

export type ProcessingStatus = v.InferOutput<typeof ProcessingStatusSchema>

export const SharingRequestSchema = v.pipe(
  v.object({
    org_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.metadata({ deprecated: true }),
      ),
    ),
    level: ShareEnumSchema,
    share_with_uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the user or workspace to share with'),
    ),
    share_with_type: EntityTypeSchema,
  }),
  v.metadata({ ref: 'SharingRequest' }),
)

export type SharingRequest = v.InferOutput<typeof SharingRequestSchema>

export const AggregationRequestSchema = v.pipe(
  v.object({
    metric: MetricDefinitionSchema,
    dimensions: v.optional(v.array(v.string()), []),
    time_dimension: v.optional(v.union([TimeDimensionSchema, v.null()])),
    search_expression: v.optional(v.union([v.string(), v.null()])),
    order_by: v.optional(v.union([v.array(OrderByClauseSchema), v.null()])),
    limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 1000),
  }),
  v.metadata({ ref: 'AggregationRequest' }),
)

export type AggregationRequest = v.InferOutput<typeof AggregationRequestSchema>

export const ExportDatasetResponseSchema = v.pipe(
  v.object({ file_url: v.string() }),
  v.metadata({ ref: 'ExportDatasetResponse' }),
)

export type ExportDatasetResponse = v.InferOutput<typeof ExportDatasetResponseSchema>

export const PaginatedResultDatasetImportTaskSchema = v.pipe(
  v.object({
    results: v.optional(v.array(DatasetImportTaskSchema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultDatasetImportTask' }),
)

export type PaginatedResultDatasetImportTask = v.InferOutput<
  typeof PaginatedResultDatasetImportTaskSchema
>

export const ListDatasetImportTasksResponseSchema = v.pipe(
  v.object({ tasks: PaginatedResultDatasetImportTaskSchema }),
  v.metadata({ ref: 'ListDatasetImportTasksResponse' }),
)

export type ListDatasetImportTasksResponse = v.InferOutput<
  typeof ListDatasetImportTasksResponseSchema
>

export const PaginatedResultDatasetPreviewSchema = v.pipe(
  v.object({
    results: v.optional(v.array(DatasetPreviewSchema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultDatasetPreview' }),
)

export type PaginatedResultDatasetPreview = v.InferOutput<
  typeof PaginatedResultDatasetPreviewSchema
>

export const ListDatasetsResponseSchema = v.pipe(
  v.object({ datasets: PaginatedResultDatasetPreviewSchema }),
  v.metadata({ ref: 'ListDatasetsResponse' }),
)

export type ListDatasetsResponse = v.InferOutput<typeof ListDatasetsResponseSchema>

export const CreateDatasetRecordsResponseSchema = v.pipe(
  v.object({
    records: v.pipe(
      v.array(DatasetRecordSchema),
      v.description('The created records, in the request order.'),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetRecordsResponse' }),
)

export type CreateDatasetRecordsResponse = v.InferOutput<typeof CreateDatasetRecordsResponseSchema>

export const PaginatedResultDatasetRecordSchema = v.pipe(
  v.object({
    results: v.optional(v.array(DatasetRecordSchema)),
    count: v.pipe(v.number(), v.integer()),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PaginatedResultDatasetRecord' }),
)

export type PaginatedResultDatasetRecord = v.InferOutput<typeof PaginatedResultDatasetRecordSchema>

export const ListDatasetRecordsResponseSchema = v.pipe(
  v.object({ records: PaginatedResultDatasetRecordSchema }),
  v.metadata({ ref: 'ListDatasetRecordsResponse' }),
)

export type ListDatasetRecordsResponse = v.InferOutput<typeof ListDatasetRecordsResponseSchema>

export const DeleteDatasetRecordsRequestSchema = v.pipe(
  v.object({
    dataset_record_ids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.minLength(1),
      v.maxLength(500),
    ),
  }),
  v.metadata({ ref: 'DeleteDatasetRecordsRequest' }),
)

export type DeleteDatasetRecordsRequest = v.InferOutput<typeof DeleteDatasetRecordsRequestSchema>

export const LogsRequestSchema = v.pipe(
  v.object({
    search_expression: v.optional(v.union([v.string(), v.null()])),
    order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  v.metadata({ ref: 'LogsRequest' }),
)

export type LogsRequest = v.InferOutput<typeof LogsRequestSchema>

export const PipelineResultsRequestSchema = v.pipe(
  v.object({
    pipeline_config_slugs: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
    search_expression: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'PipelineResultsRequest' }),
)

export type PipelineResultsRequest = v.InferOutput<typeof PipelineResultsRequestSchema>

export const SpanEvaluationsRequestSchema = v.pipe(
  v.partial(v.object({ search_expression: v.union([v.string(), v.null()]) })),
  v.metadata({ ref: 'SpanEvaluationsRequest' }),
)

export type SpanEvaluationsRequest = v.InferOutput<typeof SpanEvaluationsRequestSchema>

export const SpansRequestSchema = v.pipe(
  v.partial(v.object({ search_expression: v.union([v.string(), v.null()]) })),
  v.metadata({ ref: 'SpansRequest' }),
)

export type SpansRequest = v.InferOutput<typeof SpansRequestSchema>

export const TracesRequestSchema = v.pipe(
  v.partial(
    v.object({
      search_expression: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TracesRequest' }),
)

export type TracesRequest = v.InferOutput<typeof TracesRequestSchema>

export const UpdateDatasetRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.union([v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(50)), v.null()]),
      description: v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()]),
      metadata: v.union([v.record(v.string(), JsonValueSchema), v.null()]),
    }),
  ),
  v.metadata({ ref: 'UpdateDatasetRequest' }),
)

export type UpdateDatasetRequest = v.InferOutput<typeof UpdateDatasetRequestSchema>

export const ImportDatasetFromDatasetRequestSchema = v.pipe(
  v.object({
    dataset_record_ids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.minLength(1),
      v.maxLength(10000),
    ),
  }),
  v.metadata({ ref: 'ImportDatasetFromDatasetRequest' }),
)

export type ImportDatasetFromDatasetRequest = v.InferOutput<
  typeof ImportDatasetFromDatasetRequestSchema
>

export const ImportDatasetFromFileRequestSchema = v.pipe(
  v.object({ file_id: v.string() }),
  v.metadata({ ref: 'ImportDatasetFromFileRequest' }),
)

export type ImportDatasetFromFileRequest = v.InferOutput<typeof ImportDatasetFromFileRequestSchema>

export const ImportDatasetFromSpansRequestSchema = v.pipe(
  v.object({
    span_references: v.pipe(
      v.pipe(v.array(TelemetrySpanReferenceSchema), v.minLength(1), v.maxLength(500)),
      v.description(
        'Spans to attempt to import; unavailable references are skipped, and trace and span IDs are attached as record properties automatically.',
      ),
    ),
    mapping_contract: v.pipe(
      SpanDatasetMappingContractSchema,
      v.description(
        'Versioned rules for mapping span or resource attributes into top-level payload keys.',
      ),
    ),
  }),
  v.metadata({ ref: 'ImportDatasetFromSpansRequest' }),
)

export type ImportDatasetFromSpansRequest = v.InferOutput<
  typeof ImportDatasetFromSpansRequestSchema
>

export const CreateDatasetRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(50)),
    description: v.pipe(v.string(), v.maxCodePoints(2000)),
    metadata: v.optional(v.record(v.string(), JsonValueSchema), {}),
  }),
  v.metadata({ ref: 'CreateDatasetRequest' }),
)

export type CreateDatasetRequest = v.InferOutput<typeof CreateDatasetRequestSchema>

export const CreateDatasetRecordRequestSchema = v.pipe(
  v.object({
    payload: DatasetRecordPayloadSchema,
    properties: v.optional(v.any()),
    source: v.pipe(
      v.optional(v.picklist(['DIRECT_INPUT', 'TELEMETRY_SPAN']), 'DIRECT_INPUT'),
      v.description(
        'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
      ),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetRecordRequest' }),
)

export type CreateDatasetRecordRequest = v.InferOutput<typeof CreateDatasetRecordRequestSchema>

export const CreateDatasetRecordsItemSchema = v.pipe(
  v.object({
    payload: DatasetRecordPayloadSchema,
    properties: v.optional(v.any()),
    source: v.pipe(
      v.optional(v.picklist(['DIRECT_INPUT', 'TELEMETRY_SPAN']), 'DIRECT_INPUT'),
      v.description(
        'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
      ),
    ),
    id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Optional client-generated record ID, to retry safely: a record with this ID that already exists in the dataset is returned as is instead of being created again.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetRecordsItem' }),
)

export type CreateDatasetRecordsItem = v.InferOutput<typeof CreateDatasetRecordsItemSchema>

export const CreateDatasetRecordsRequestSchema = v.pipe(
  v.object({
    records: v.pipe(
      v.pipe(v.array(CreateDatasetRecordsItemSchema), v.minLength(1), v.maxLength(100)),
      v.description(
        'Records to add. They are created together: if one is invalid, none is created.',
      ),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetRecordsRequest' }),
)

export type CreateDatasetRecordsRequest = v.InferOutput<typeof CreateDatasetRecordsRequestSchema>

export const UpdateDatasetRecordPayloadRequestSchema = v.pipe(
  v.object({ payload: DatasetRecordPayloadSchema }),
  v.metadata({ ref: 'UpdateDatasetRecordPayloadRequest' }),
)

export type UpdateDatasetRecordPayloadRequest = v.InferOutput<
  typeof UpdateDatasetRecordPayloadRequestSchema
>

export const UpdateDatasetRecordPropertiesRequestSchema = v.pipe(
  v.object({ properties: v.any() }),
  v.metadata({ ref: 'UpdateDatasetRecordPropertiesRequest' }),
)

export type UpdateDatasetRecordPropertiesRequest = v.InferOutput<
  typeof UpdateDatasetRecordPropertiesRequestSchema
>

export const ScorerVersionSchema = v.pipe(
  v.object({
    version: v.pipe(v.number(), v.integer()),
    config: LlmJudgeConfigSchema,
    variables: v.array(v.string()),
    creator_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_type: v.optional(PrincipalTypeSchema, 'user'),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'ScorerVersion' }),
)

export type ScorerVersion = v.InferOutput<typeof ScorerVersionSchema>

export const ScorerSchema = v.pipe(
  v.object({
    slug: v.string(),
    name: v.string(),
    description: v.union([v.string(), v.null()]),
    kind: ScorerKindSchema,
    latest_version: ScorerVersionSchema,
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'Scorer' }),
)

export type Scorer = v.InferOutput<typeof ScorerSchema>

export const CreateConnectorRequestSchema = v.pipe(
  v.object({
    headers: v.optional(
      v.pipe(
        v.union([v.any(), v.null()]),
        v.description('Optional scoped credentials to be sent with connector requests.'),
      ),
    ),
    global_headers: v.pipe(
      v.optional(v.record(v.string(), GlobalHeaderValueSchema), {}),
      v.description(
        'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
      ),
    ),
    oauth2_server_metadata: v.optional(
      v.pipe(
        v.union([ExtendedOAuthServerMetadataSchema, v.null()]),
        v.description(
          'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
        ),
      ),
    ),
    oauth2_server_metadata_url: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
        v.description(
          'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        v.description('Optional human-readable title for the connector.'),
      ),
    ),
    description: v.pipe(v.string(), v.description('The description of the connector.')),
    icon_url: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The optional url of the icon you want to associate to the connector.'),
      ),
    ),
    server: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The URL of the connector server.'),
    ),
    visibility: v.pipe(
      v.optional(PublicResourceVisibilitySchema, 'private'),
      v.description(
        "Visibility of the connector. Use 'shared_workspace' for workspace scoped connectors, or 'private' for private connectors.",
      ),
    ),
    auth_methods: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.union([
              v.intersect([OAuth2AuthMethodSchema, v.object({ method_type: v.literal('oauth2') })]),
              v.intersect([BearerAuthMethodSchema, v.object({ method_type: v.literal('bearer') })]),
              v.intersect([NoneAuthMethodSchema, v.object({ method_type: v.literal('none') })]),
            ]),
          ),
          v.null(),
        ]),
        v.description('Authentication methods supported by the connector.'),
      ),
    ),
    system_prompt: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Optional system prompt for the connector.'),
      ),
    ),
    protocol: v.pipe(
      v.optional(v.literal('mcp'), 'mcp'),
      v.description("Protocol of the connector. Use 'mcp' for MCP connectors."),
    ),
  }),
  v.metadata({ ref: 'CreateConnectorRequest' }),
)

export type CreateConnectorRequest = v.InferOutput<typeof CreateConnectorRequestSchema>

export const CreateHTTPConnectorRequestSchema = v.pipe(
  v.object({
    headers: v.optional(
      v.pipe(
        v.union([v.any(), v.null()]),
        v.description('Optional scoped credentials to be sent with connector requests.'),
      ),
    ),
    global_headers: v.pipe(
      v.optional(v.record(v.string(), GlobalHeaderValueSchema), {}),
      v.description(
        'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
      ),
    ),
    oauth2_server_metadata: v.optional(
      v.pipe(
        v.union([ExtendedOAuthServerMetadataSchema, v.null()]),
        v.description(
          'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
        ),
      ),
    ),
    oauth2_server_metadata_url: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
        v.description(
          'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        v.description('Optional human-readable title for the connector.'),
      ),
    ),
    description: v.pipe(v.string(), v.description('The description of the connector.')),
    icon_url: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The optional url of the icon you want to associate to the connector.'),
      ),
    ),
    server: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The URL of the connector server.'),
    ),
    visibility: v.pipe(
      v.optional(PublicResourceVisibilitySchema, 'private'),
      v.description(
        "Visibility of the connector. Use 'shared_workspace' for workspace scoped connectors, or 'private' for private connectors.",
      ),
    ),
    auth_methods: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.union([
              v.intersect([OAuth2AuthMethodSchema, v.object({ method_type: v.literal('oauth2') })]),
              v.intersect([BearerAuthMethodSchema, v.object({ method_type: v.literal('bearer') })]),
              v.intersect([NoneAuthMethodSchema, v.object({ method_type: v.literal('none') })]),
            ]),
          ),
          v.null(),
        ]),
        v.description('Authentication methods supported by the connector.'),
      ),
    ),
    system_prompt: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Optional system prompt for the connector.'),
      ),
    ),
    protocol: v.literal('http'),
  }),
  v.metadata({ ref: 'CreateHTTPConnectorRequest' }),
)

export type CreateHTTPConnectorRequest = v.InferOutput<typeof CreateHTTPConnectorRequestSchema>

export const UpdateHTTPConnectorRequestSchema = v.pipe(
  v.strictObject({
    title: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        v.description('Optional human-readable title for the connector.'),
      ),
    ),
    name: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('The name of the connector.')),
    ),
    description: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('The description of the connector.')),
    ),
    icon_url: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The optional url of the icon you want to associate to the connector.'),
      ),
    ),
    server: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
        v.description(
          'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
        ),
      ),
    ),
    auth_methods: v.optional(
      v.pipe(
        v.union([
          v.array(
            v.union([
              v.union([
                v.intersect([
                  OAuth2AuthMethodSchema,
                  v.object({ method_type: v.literal('oauth2') }),
                ]),
                v.intersect([
                  BearerAuthMethodSchema,
                  v.object({ method_type: v.literal('bearer') }),
                ]),
                v.intersect([NoneAuthMethodSchema, v.object({ method_type: v.literal('none') })]),
              ]),
              AuthenticationMethodCreateOrUpdateRequestSchema,
            ]),
          ),
          v.null(),
        ]),
        v.description('Authentication methods supported by the connector.'),
      ),
    ),
    protocol: v.literal('http'),
  }),
  v.metadata({ ref: 'UpdateHTTPConnectorRequest' }),
)

export type UpdateHTTPConnectorRequest = v.InferOutput<typeof UpdateHTTPConnectorRequestSchema>

export const ConnectorToolResultMetadataSchema = v.pipe(
  v.pipe(
    v.looseObject({
      isError: v.optional(v.boolean(), false),
      structuredContent: v.optional(v.union([v.any(), v.null()])),
      _meta: v.optional(v.union([v.any(), v.null()])),
    }),
    v.description('MCP-specific result metadata (isError, structuredContent, _meta).'),
  ),
  v.metadata({ ref: 'ConnectorToolResultMetadata' }),
)

export type ConnectorToolResultMetadata = v.InferOutput<typeof ConnectorToolResultMetadataSchema>

export const ConnectorToolCallMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ mcp_meta: v.union([ConnectorToolResultMetadataSchema, v.null()]) })),
    v.description(
      "Metadata wrapper for MCP tool call responses.\n\nNests MCP-specific fields under `mcp_meta` to avoid collisions with other\nmetadata keys (e.g. `tool_call_result`) in Harmattan's streaming deltas.",
    ),
  ),
  v.metadata({ ref: 'ConnectorToolCallMetadata' }),
)

export type ConnectorToolCallMetadata = v.InferOutput<typeof ConnectorToolCallMetadataSchema>

export const ConnectorCallToolRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ arguments: v.any() })),
    v.description('Request body for calling an MCP tool.'),
  ),
  v.metadata({ ref: 'ConnectorCallToolRequest' }),
)

export type ConnectorCallToolRequest = v.InferOutput<typeof ConnectorCallToolRequestSchema>

export const ConnectorToolCallResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      content: v.array(
        v.union([
          v.intersect([TextContentSchema, v.object({ type: v.literal('text') })]),
          v.intersect([ImageContentSchema, v.object({ type: v.literal('image') })]),
          v.intersect([AudioContentSchema, v.object({ type: v.literal('audio') })]),
          v.intersect([ResourceLinkSchema, v.object({ type: v.literal('resource_link') })]),
          v.intersect([EmbeddedResourceSchema, v.object({ type: v.literal('resource') })]),
        ]),
      ),
      metadata: v.optional(v.union([ConnectorToolCallMetadataSchema, v.null()])),
    }),
    v.description(
      'Response from calling an MCP tool.\n\nWe override mcp_types.CallToolResult because:\n- Models only support `content`, not `structuredContent` at top level\n- Downstream consumers (le-chat, etc.) need structuredContent/isError/_meta via metadata\n\nSYNC: Keep in sync with Harmattan (orchestrator) for harmonized tool result processing.',
    ),
  ),
  v.metadata({ ref: 'ConnectorToolCallResponse' }),
)

export type ConnectorToolCallResponse = v.InferOutput<typeof ConnectorToolCallResponseSchema>

export const CreateTriggerActionSchema = v.pipe(
  v.object({
    primitive_id: v.pipe(
      v.string(),
      v.description('ID of the target primitive (workflow, agent, or app)'),
    ),
    type: v.pipe(TriggerActionTypeSchema, v.description('Action to execute')),
  }),
  v.metadata({ ref: 'CreateTriggerAction' }),
)

export type CreateTriggerAction = v.InferOutput<typeof CreateTriggerActionSchema>

export const TriggerActionSchema = v.pipe(
  v.object({ primitive_id: v.string(), type: TriggerActionTypeSchema }),
  v.metadata({ ref: 'TriggerAction' }),
)

export type TriggerAction = v.InferOutput<typeof TriggerActionSchema>

export const CreateTriggerSchema = v.pipe(
  v.object({
    event_source_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the event source that fires this trigger'),
    ),
    handler: v.pipe(TriggerHandlerSchema, v.description('workflows, agents, or spaces')),
    action: v.pipe(
      CreateTriggerActionSchema,
      v.description('Action to execute when the trigger fires'),
    ),
    filters: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "jmespath expression to filter events, e.g. event_type == 'push' && repository.name == 'dashboard'",
        ),
      ),
    ),
    owner_type: TriggersOwnerTypeSchema,
    title: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable title of the trigger'),
    ),
  }),
  v.metadata({ ref: 'CreateTrigger' }),
)

export type CreateTrigger = v.InferOutput<typeof CreateTriggerSchema>

export const CreateWebhookSchema = v.pipe(
  v.object({
    provider: WebhookProviderSchema,
    owner_type: v.optional(TriggersOwnerTypeSchema, 'workspace'),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('Human-readable name for this webhook'),
    ),
    description: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
        v.description('What this webhook is used for'),
      ),
    ),
    secret: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.minCodePoints(15), v.maxCodePoints(1024)), v.null()]),
        v.description('Signing secret provided by the third-party provider'),
      ),
    ),
    encryption_key: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.minCodePoints(15), v.maxCodePoints(16384)), v.null()]),
        v.description('Encryption key used to decrypt webhook payloads'),
      ),
    ),
    url_verification_token: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)), v.null()]),
        v.description(
          'Token the provider echoes back when verifying the URL. Required for WhatsApp (paste the same value in the Verify token field of the Meta App Dashboard), forbidden for other providers',
        ),
      ),
    ),
    expires_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    signature_hash_algorithm: v.optional(v.union([WebhookSignatureHashAlgorithmSchema, v.null()])),
    signature_header_name: v.optional(
      v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()]),
    ),
    validity_period_second: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(604800)), v.null()]),
        v.description(
          'Maximum allowed drift in seconds between the signed timestamp and reception time, eg 300',
        ),
      ),
    ),
    signature_extractor_regex: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
        v.description('Regex to extract signature, eg sha256=(.*)'),
      ),
    ),
    timestamp_extractor_regex: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
        v.description(
          'Regex to extract the timestamp from the rendered timestamp_pattern (the signature header by default), used as {timestamp}, eg t=([^,]+). Defaults to the whole value when timestamp_pattern is set',
        ),
      ),
    ),
    timestamp_pattern: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
        v.description(
          'Pattern for the timestamp used as {timestamp}, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {headers.X-Slack-Request-Timestamp} or {body.webhookTimestamp}. Defaults to the signature header when timestamp_extractor_regex is set',
        ),
      ),
    ),
    signature_payload_pattern: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
        v.description('Pattern for signature payload, eg {body} or {timestamp}.{body}'),
      ),
    ),
    signature_encoding: v.optional(v.union([WebhookSignatureEncodingSchema, v.null()])),
    success_status_code: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(299)), v.null()]),
        v.description('HTTP status code returned for accepted deliveries, eg 200'),
      ),
    ),
    event_type_pattern: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
        v.description(
          'Pattern for the event type, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.type} or {headers.X-GitHub-Event}',
        ),
      ),
    ),
    event_id_pattern: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
        v.description(
          'Pattern for a unique event identifier used to deduplicate deliveries, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.id} or {body.event_id}.{headers.X-Delivery-Id}. Defaults to a hash of the request body',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateWebhook' }),
)

export type CreateWebhook = v.InferOutput<typeof CreateWebhookSchema>

export const TriggerEventSchema = v.pipe(
  v.object({
    event_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    trigger_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    source_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: TriggerStatusValueSchema,
    received_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    submitted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    triggered_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    detail: v.union([v.string(), v.null()]),
    url: v.union([v.string(), v.null()]),
  }),
  v.metadata({ ref: 'TriggerEvent' }),
)

export type TriggerEvent = v.InferOutput<typeof TriggerEventSchema>

export const TriggerEventListSchema = v.pipe(
  v.object({ data: v.array(TriggerEventSchema) }),
  v.metadata({ ref: 'TriggerEventList' }),
)

export type TriggerEventList = v.InferOutput<typeof TriggerEventListSchema>

export const WebhookSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    organization_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    owner_type: TriggersOwnerTypeSchema,
    provider: WebhookProviderSchema,
    name: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    url: v.string(),
    http_method: v.string(),
    url_verified: v.union([v.boolean(), v.null()]),
    url_verification_token: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Token the provider echoes back when verifying the URL (WhatsApp: the Verify token)',
        ),
      ),
    ),
    signature_hash_algorithm: v.union([WebhookSignatureHashAlgorithmSchema, v.null()]),
    signature_header_name: v.union([v.string(), v.null()]),
    validity_period_second: v.union([v.pipe(v.number(), v.integer()), v.null()]),
    signature_extractor_regex: v.union([v.string(), v.null()]),
    timestamp_extractor_regex: v.union([v.string(), v.null()]),
    signature_payload_pattern: v.union([v.string(), v.null()]),
    signature_encoding: v.union([WebhookSignatureEncodingSchema, v.null()]),
    success_status_code: v.union([v.pipe(v.number(), v.integer()), v.null()]),
    event_type_path: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true })),
    ),
    event_type_pattern: v.optional(v.union([v.string(), v.null()])),
    event_id_pattern: v.optional(v.union([v.string(), v.null()])),
    timestamp_pattern: v.optional(v.union([v.string(), v.null()])),
    expires_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const TriggerSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    creator_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    organization_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    customer_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    owner_type: TriggersOwnerTypeSchema,
    event_source: WebhookSchema,
    handler: TriggerHandlerSchema,
    action: TriggerActionSchema,
    filters: v.union([v.string(), v.null()]),
    title: v.string(),
  }),
  v.metadata({ ref: 'Trigger' }),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const WebhookSigningSecretSchema = v.pipe(
  v.pipe(
    v.object({ signing_secret: v.string() }),
    v.description('Signing secret for a Notion webhook, returned to complete URL verification'),
  ),
  v.metadata({ ref: 'WebhookSigningSecret' }),
)

export type WebhookSigningSecret = v.InferOutput<typeof WebhookSigningSecretSchema>

export const BudgetDetailSchema = v.pipe(
  v.object({
    usage_percentage: v.pipe(
      v.number(),
      v.description('Percentage of the budget consumed for the requested billing period (0-100).'),
      v.metadata({ examples: [42.5] }),
    ),
    initial_budget: v.pipe(
      v.number(),
      v.description(
        'Initial budget allocated for the billing period, expressed in the budget currency.',
      ),
      v.metadata({ examples: [300] }),
    ),
    currency: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'ISO 4217 currency code of the budget (e.g. EUR, USD). The applicable budget is lazily materialized for the requested period, so this is only null when no budget could be derived.',
        ),
        v.metadata({ examples: ['EUR'] }),
      ),
    ),
    reset_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Timestamp at which the requested billing period resets (start of the next period).',
      ),
      v.metadata({ examples: ['2026-08-01T00:00:00Z'] }),
    ),
    payg_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether pay-as-you-go overage is enabled for this budget type. Only meaningful for the Vibe budget.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.metadata({ ref: 'BudgetDetail' }),
)

export type BudgetDetail = v.InferOutput<typeof BudgetDetailSchema>

export const GetBudgetResponseSchema = v.pipe(
  v.object({
    vibe_budget: v.pipe(BudgetDetailSchema, v.description('Vibe-specific budget usage details.')),
    api_budget: v.pipe(BudgetDetailSchema, v.description('API budget usage details.')),
  }),
  v.metadata({ ref: 'GetBudgetResponse' }),
)

export type GetBudgetResponse = v.InferOutput<typeof GetBudgetResponseSchema>

export const GetSubscriptionResponseSchema = v.pipe(
  v.object({
    plan_name: v.pipe(
      v.string(),
      v.description(
        'Unified plan name. One of: FREE, INDIVIDUAL, EDU, TEAM. Reflects the active Mistral licence (chat subscription) or FREE when no subscription exists.',
      ),
      v.metadata({ examples: ['INDIVIDUAL', 'FREE'] }),
    ),
    payg_enabled: v.pipe(
      v.boolean(),
      v.description('Whether pay-as-you-go is active (an API subscription is active).'),
      v.metadata({ examples: [false] }),
    ),
    vibe_payg_enabled: v.pipe(
      v.boolean(),
      v.description('Whether pay-as-you-go is enabled for Vibe Code specifically.'),
      v.metadata({ examples: [false] }),
    ),
    enterprise: v.pipe(
      v.boolean(),
      v.description('Whether the organization is on the Enterprise tier (org_tier == ENTERPRISE).'),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.metadata({ ref: 'GetSubscriptionResponse' }),
)

export type GetSubscriptionResponse = v.InferOutput<typeof GetSubscriptionResponseSchema>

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
